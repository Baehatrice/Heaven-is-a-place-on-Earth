var process={env:{}},__dirname='',Buffer={byteLength:s=>new TextEncoder().encode(s).length};
(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };

  // tools/node_modules/@noble/hashes/crypto.js
  var require_crypto = __commonJS({
    "tools/node_modules/@noble/hashes/crypto.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.crypto = void 0;
      exports.crypto = typeof globalThis === "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
    }
  });

  // tools/node_modules/@noble/hashes/utils.js
  var require_utils = __commonJS({
    "tools/node_modules/@noble/hashes/utils.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.wrapXOFConstructorWithOpts = exports.wrapConstructorWithOpts = exports.wrapConstructor = exports.Hash = exports.nextTick = exports.swap32IfBE = exports.byteSwapIfBE = exports.swap8IfBE = exports.isLE = void 0;
      exports.isBytes = isBytes;
      exports.anumber = anumber;
      exports.abytes = abytes;
      exports.ahash = ahash;
      exports.aexists = aexists;
      exports.aoutput = aoutput;
      exports.u8 = u8;
      exports.u32 = u32;
      exports.clean = clean;
      exports.createView = createView;
      exports.rotr = rotr;
      exports.rotl = rotl;
      exports.byteSwap = byteSwap;
      exports.byteSwap32 = byteSwap32;
      exports.bytesToHex = bytesToHex;
      exports.hexToBytes = hexToBytes;
      exports.asyncLoop = asyncLoop;
      exports.utf8ToBytes = utf8ToBytes;
      exports.bytesToUtf8 = bytesToUtf8;
      exports.toBytes = toBytes;
      exports.kdfInputToBytes = kdfInputToBytes;
      exports.concatBytes = concatBytes;
      exports.checkOpts = checkOpts;
      exports.createHasher = createHasher;
      exports.createOptHasher = createOptHasher;
      exports.createXOFer = createXOFer;
      exports.randomBytes = randomBytes;
      var crypto_1 = require_crypto();
      function isBytes(a) {
        return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array";
      }
      function anumber(n) {
        if (!Number.isSafeInteger(n) || n < 0)
          throw new Error("positive integer expected, got " + n);
      }
      function abytes(b, ...lengths) {
        if (!isBytes(b))
          throw new Error("Uint8Array expected");
        if (lengths.length > 0 && !lengths.includes(b.length))
          throw new Error("Uint8Array expected of length " + lengths + ", got length=" + b.length);
      }
      function ahash(h) {
        if (typeof h !== "function" || typeof h.create !== "function")
          throw new Error("Hash should be wrapped by utils.createHasher");
        anumber(h.outputLen);
        anumber(h.blockLen);
      }
      function aexists(instance, checkFinished = true) {
        if (instance.destroyed)
          throw new Error("Hash instance has been destroyed");
        if (checkFinished && instance.finished)
          throw new Error("Hash#digest() has already been called");
      }
      function aoutput(out, instance) {
        abytes(out);
        const min = instance.outputLen;
        if (out.length < min) {
          throw new Error("digestInto() expects output buffer of length at least " + min);
        }
      }
      function u8(arr) {
        return new Uint8Array(arr.buffer, arr.byteOffset, arr.byteLength);
      }
      function u32(arr) {
        return new Uint32Array(arr.buffer, arr.byteOffset, Math.floor(arr.byteLength / 4));
      }
      function clean(...arrays) {
        for (let i = 0; i < arrays.length; i++) {
          arrays[i].fill(0);
        }
      }
      function createView(arr) {
        return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
      }
      function rotr(word, shift) {
        return word << 32 - shift | word >>> shift;
      }
      function rotl(word, shift) {
        return word << shift | word >>> 32 - shift >>> 0;
      }
      exports.isLE = (() => new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68)();
      function byteSwap(word) {
        return word << 24 & 4278190080 | word << 8 & 16711680 | word >>> 8 & 65280 | word >>> 24 & 255;
      }
      exports.swap8IfBE = exports.isLE ? (n) => n : (n) => byteSwap(n);
      exports.byteSwapIfBE = exports.swap8IfBE;
      function byteSwap32(arr) {
        for (let i = 0; i < arr.length; i++) {
          arr[i] = byteSwap(arr[i]);
        }
        return arr;
      }
      exports.swap32IfBE = exports.isLE ? (u) => u : byteSwap32;
      var hasHexBuiltin = /* @__PURE__ */ (() => (
        // @ts-ignore
        typeof Uint8Array.from([]).toHex === "function" && typeof Uint8Array.fromHex === "function"
      ))();
      var hexes = /* @__PURE__ */ Array.from({ length: 256 }, (_, i) => i.toString(16).padStart(2, "0"));
      function bytesToHex(bytes) {
        abytes(bytes);
        if (hasHexBuiltin)
          return bytes.toHex();
        let hex = "";
        for (let i = 0; i < bytes.length; i++) {
          hex += hexes[bytes[i]];
        }
        return hex;
      }
      var asciis = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
      function asciiToBase16(ch) {
        if (ch >= asciis._0 && ch <= asciis._9)
          return ch - asciis._0;
        if (ch >= asciis.A && ch <= asciis.F)
          return ch - (asciis.A - 10);
        if (ch >= asciis.a && ch <= asciis.f)
          return ch - (asciis.a - 10);
        return;
      }
      function hexToBytes(hex) {
        if (typeof hex !== "string")
          throw new Error("hex string expected, got " + typeof hex);
        if (hasHexBuiltin)
          return Uint8Array.fromHex(hex);
        const hl = hex.length;
        const al = hl / 2;
        if (hl % 2)
          throw new Error("hex string expected, got unpadded hex of length " + hl);
        const array = new Uint8Array(al);
        for (let ai = 0, hi = 0; ai < al; ai++, hi += 2) {
          const n1 = asciiToBase16(hex.charCodeAt(hi));
          const n2 = asciiToBase16(hex.charCodeAt(hi + 1));
          if (n1 === void 0 || n2 === void 0) {
            const char = hex[hi] + hex[hi + 1];
            throw new Error('hex string expected, got non-hex character "' + char + '" at index ' + hi);
          }
          array[ai] = n1 * 16 + n2;
        }
        return array;
      }
      var nextTick = async () => {
      };
      exports.nextTick = nextTick;
      async function asyncLoop(iters, tick, cb) {
        let ts = Date.now();
        for (let i = 0; i < iters; i++) {
          cb(i);
          const diff = Date.now() - ts;
          if (diff >= 0 && diff < tick)
            continue;
          await (0, exports.nextTick)();
          ts += diff;
        }
      }
      function utf8ToBytes(str) {
        if (typeof str !== "string")
          throw new Error("string expected");
        return new Uint8Array(new TextEncoder().encode(str));
      }
      function bytesToUtf8(bytes) {
        return new TextDecoder().decode(bytes);
      }
      function toBytes(data) {
        if (typeof data === "string")
          data = utf8ToBytes(data);
        abytes(data);
        return data;
      }
      function kdfInputToBytes(data) {
        if (typeof data === "string")
          data = utf8ToBytes(data);
        abytes(data);
        return data;
      }
      function concatBytes(...arrays) {
        let sum = 0;
        for (let i = 0; i < arrays.length; i++) {
          const a = arrays[i];
          abytes(a);
          sum += a.length;
        }
        const res = new Uint8Array(sum);
        for (let i = 0, pad = 0; i < arrays.length; i++) {
          const a = arrays[i];
          res.set(a, pad);
          pad += a.length;
        }
        return res;
      }
      function checkOpts(defaults, opts) {
        if (opts !== void 0 && {}.toString.call(opts) !== "[object Object]")
          throw new Error("options should be object or undefined");
        const merged = Object.assign(defaults, opts);
        return merged;
      }
      var Hash = class {
      };
      exports.Hash = Hash;
      function createHasher(hashCons) {
        const hashC = (msg) => hashCons().update(toBytes(msg)).digest();
        const tmp = hashCons();
        hashC.outputLen = tmp.outputLen;
        hashC.blockLen = tmp.blockLen;
        hashC.create = () => hashCons();
        return hashC;
      }
      function createOptHasher(hashCons) {
        const hashC = (msg, opts) => hashCons(opts).update(toBytes(msg)).digest();
        const tmp = hashCons({});
        hashC.outputLen = tmp.outputLen;
        hashC.blockLen = tmp.blockLen;
        hashC.create = (opts) => hashCons(opts);
        return hashC;
      }
      function createXOFer(hashCons) {
        const hashC = (msg, opts) => hashCons(opts).update(toBytes(msg)).digest();
        const tmp = hashCons({});
        hashC.outputLen = tmp.outputLen;
        hashC.blockLen = tmp.blockLen;
        hashC.create = (opts) => hashCons(opts);
        return hashC;
      }
      exports.wrapConstructor = createHasher;
      exports.wrapConstructorWithOpts = createOptHasher;
      exports.wrapXOFConstructorWithOpts = createXOFer;
      function randomBytes(bytesLength = 32) {
        if (crypto_1.crypto && typeof crypto_1.crypto.getRandomValues === "function") {
          return crypto_1.crypto.getRandomValues(new Uint8Array(bytesLength));
        }
        if (crypto_1.crypto && typeof crypto_1.crypto.randomBytes === "function") {
          return Uint8Array.from(crypto_1.crypto.randomBytes(bytesLength));
        }
        throw new Error("crypto.getRandomValues must be defined");
      }
    }
  });

  // tools/node_modules/@noble/hashes/_md.js
  var require_md = __commonJS({
    "tools/node_modules/@noble/hashes/_md.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.SHA512_IV = exports.SHA384_IV = exports.SHA224_IV = exports.SHA256_IV = exports.HashMD = void 0;
      exports.setBigUint64 = setBigUint64;
      exports.Chi = Chi;
      exports.Maj = Maj;
      var utils_ts_1 = require_utils();
      function setBigUint64(view, byteOffset, value, isLE) {
        if (typeof view.setBigUint64 === "function")
          return view.setBigUint64(byteOffset, value, isLE);
        const _32n = BigInt(32);
        const _u32_max = BigInt(4294967295);
        const wh = Number(value >> _32n & _u32_max);
        const wl = Number(value & _u32_max);
        const h = isLE ? 4 : 0;
        const l = isLE ? 0 : 4;
        view.setUint32(byteOffset + h, wh, isLE);
        view.setUint32(byteOffset + l, wl, isLE);
      }
      function Chi(a, b, c) {
        return a & b ^ ~a & c;
      }
      function Maj(a, b, c) {
        return a & b ^ a & c ^ b & c;
      }
      var HashMD = class extends utils_ts_1.Hash {
        constructor(blockLen, outputLen, padOffset, isLE) {
          super();
          this.finished = false;
          this.length = 0;
          this.pos = 0;
          this.destroyed = false;
          this.blockLen = blockLen;
          this.outputLen = outputLen;
          this.padOffset = padOffset;
          this.isLE = isLE;
          this.buffer = new Uint8Array(blockLen);
          this.view = (0, utils_ts_1.createView)(this.buffer);
        }
        update(data) {
          (0, utils_ts_1.aexists)(this);
          data = (0, utils_ts_1.toBytes)(data);
          (0, utils_ts_1.abytes)(data);
          const { view, buffer, blockLen } = this;
          const len = data.length;
          for (let pos = 0; pos < len; ) {
            const take = Math.min(blockLen - this.pos, len - pos);
            if (take === blockLen) {
              const dataView = (0, utils_ts_1.createView)(data);
              for (; blockLen <= len - pos; pos += blockLen)
                this.process(dataView, pos);
              continue;
            }
            buffer.set(data.subarray(pos, pos + take), this.pos);
            this.pos += take;
            pos += take;
            if (this.pos === blockLen) {
              this.process(view, 0);
              this.pos = 0;
            }
          }
          this.length += data.length;
          this.roundClean();
          return this;
        }
        digestInto(out) {
          (0, utils_ts_1.aexists)(this);
          (0, utils_ts_1.aoutput)(out, this);
          this.finished = true;
          const { buffer, view, blockLen, isLE } = this;
          let { pos } = this;
          buffer[pos++] = 128;
          (0, utils_ts_1.clean)(this.buffer.subarray(pos));
          if (this.padOffset > blockLen - pos) {
            this.process(view, 0);
            pos = 0;
          }
          for (let i = pos; i < blockLen; i++)
            buffer[i] = 0;
          setBigUint64(view, blockLen - 8, BigInt(this.length * 8), isLE);
          this.process(view, 0);
          const oview = (0, utils_ts_1.createView)(out);
          const len = this.outputLen;
          if (len % 4)
            throw new Error("_sha2: outputLen should be aligned to 32bit");
          const outLen = len / 4;
          const state = this.get();
          if (outLen > state.length)
            throw new Error("_sha2: outputLen bigger than state");
          for (let i = 0; i < outLen; i++)
            oview.setUint32(4 * i, state[i], isLE);
        }
        digest() {
          const { buffer, outputLen } = this;
          this.digestInto(buffer);
          const res = buffer.slice(0, outputLen);
          this.destroy();
          return res;
        }
        _cloneInto(to) {
          to || (to = new this.constructor());
          to.set(...this.get());
          const { blockLen, buffer, length, finished, destroyed, pos } = this;
          to.destroyed = destroyed;
          to.finished = finished;
          to.length = length;
          to.pos = pos;
          if (length % blockLen)
            to.buffer.set(buffer);
          return to;
        }
        clone() {
          return this._cloneInto();
        }
      };
      exports.HashMD = HashMD;
      exports.SHA256_IV = Uint32Array.from([
        1779033703,
        3144134277,
        1013904242,
        2773480762,
        1359893119,
        2600822924,
        528734635,
        1541459225
      ]);
      exports.SHA224_IV = Uint32Array.from([
        3238371032,
        914150663,
        812702999,
        4144912697,
        4290775857,
        1750603025,
        1694076839,
        3204075428
      ]);
      exports.SHA384_IV = Uint32Array.from([
        3418070365,
        3238371032,
        1654270250,
        914150663,
        2438529370,
        812702999,
        355462360,
        4144912697,
        1731405415,
        4290775857,
        2394180231,
        1750603025,
        3675008525,
        1694076839,
        1203062813,
        3204075428
      ]);
      exports.SHA512_IV = Uint32Array.from([
        1779033703,
        4089235720,
        3144134277,
        2227873595,
        1013904242,
        4271175723,
        2773480762,
        1595750129,
        1359893119,
        2917565137,
        2600822924,
        725511199,
        528734635,
        4215389547,
        1541459225,
        327033209
      ]);
    }
  });

  // tools/node_modules/@noble/hashes/_u64.js
  var require_u64 = __commonJS({
    "tools/node_modules/@noble/hashes/_u64.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.toBig = exports.shrSL = exports.shrSH = exports.rotrSL = exports.rotrSH = exports.rotrBL = exports.rotrBH = exports.rotr32L = exports.rotr32H = exports.rotlSL = exports.rotlSH = exports.rotlBL = exports.rotlBH = exports.add5L = exports.add5H = exports.add4L = exports.add4H = exports.add3L = exports.add3H = void 0;
      exports.add = add;
      exports.fromBig = fromBig;
      exports.split = split;
      var U32_MASK64 = /* @__PURE__ */ BigInt(2 ** 32 - 1);
      var _32n = /* @__PURE__ */ BigInt(32);
      function fromBig(n, le = false) {
        if (le)
          return { h: Number(n & U32_MASK64), l: Number(n >> _32n & U32_MASK64) };
        return { h: Number(n >> _32n & U32_MASK64) | 0, l: Number(n & U32_MASK64) | 0 };
      }
      function split(lst, le = false) {
        const len = lst.length;
        let Ah = new Uint32Array(len);
        let Al = new Uint32Array(len);
        for (let i = 0; i < len; i++) {
          const { h, l } = fromBig(lst[i], le);
          [Ah[i], Al[i]] = [h, l];
        }
        return [Ah, Al];
      }
      var toBig = (h, l) => BigInt(h >>> 0) << _32n | BigInt(l >>> 0);
      exports.toBig = toBig;
      var shrSH = (h, _l, s) => h >>> s;
      exports.shrSH = shrSH;
      var shrSL = (h, l, s) => h << 32 - s | l >>> s;
      exports.shrSL = shrSL;
      var rotrSH = (h, l, s) => h >>> s | l << 32 - s;
      exports.rotrSH = rotrSH;
      var rotrSL = (h, l, s) => h << 32 - s | l >>> s;
      exports.rotrSL = rotrSL;
      var rotrBH = (h, l, s) => h << 64 - s | l >>> s - 32;
      exports.rotrBH = rotrBH;
      var rotrBL = (h, l, s) => h >>> s - 32 | l << 64 - s;
      exports.rotrBL = rotrBL;
      var rotr32H = (_h, l) => l;
      exports.rotr32H = rotr32H;
      var rotr32L = (h, _l) => h;
      exports.rotr32L = rotr32L;
      var rotlSH = (h, l, s) => h << s | l >>> 32 - s;
      exports.rotlSH = rotlSH;
      var rotlSL = (h, l, s) => l << s | h >>> 32 - s;
      exports.rotlSL = rotlSL;
      var rotlBH = (h, l, s) => l << s - 32 | h >>> 64 - s;
      exports.rotlBH = rotlBH;
      var rotlBL = (h, l, s) => h << s - 32 | l >>> 64 - s;
      exports.rotlBL = rotlBL;
      function add(Ah, Al, Bh, Bl) {
        const l = (Al >>> 0) + (Bl >>> 0);
        return { h: Ah + Bh + (l / 2 ** 32 | 0) | 0, l: l | 0 };
      }
      var add3L = (Al, Bl, Cl) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0);
      exports.add3L = add3L;
      var add3H = (low, Ah, Bh, Ch) => Ah + Bh + Ch + (low / 2 ** 32 | 0) | 0;
      exports.add3H = add3H;
      var add4L = (Al, Bl, Cl, Dl) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0) + (Dl >>> 0);
      exports.add4L = add4L;
      var add4H = (low, Ah, Bh, Ch, Dh) => Ah + Bh + Ch + Dh + (low / 2 ** 32 | 0) | 0;
      exports.add4H = add4H;
      var add5L = (Al, Bl, Cl, Dl, El) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0) + (Dl >>> 0) + (El >>> 0);
      exports.add5L = add5L;
      var add5H = (low, Ah, Bh, Ch, Dh, Eh) => Ah + Bh + Ch + Dh + Eh + (low / 2 ** 32 | 0) | 0;
      exports.add5H = add5H;
      var u64 = {
        fromBig,
        split,
        toBig,
        shrSH,
        shrSL,
        rotrSH,
        rotrSL,
        rotrBH,
        rotrBL,
        rotr32H,
        rotr32L,
        rotlSH,
        rotlSL,
        rotlBH,
        rotlBL,
        add,
        add3L,
        add3H,
        add4L,
        add4H,
        add5H,
        add5L
      };
      exports.default = u64;
    }
  });

  // tools/node_modules/@noble/hashes/sha2.js
  var require_sha2 = __commonJS({
    "tools/node_modules/@noble/hashes/sha2.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.sha512_224 = exports.sha512_256 = exports.sha384 = exports.sha512 = exports.sha224 = exports.sha256 = exports.SHA512_256 = exports.SHA512_224 = exports.SHA384 = exports.SHA512 = exports.SHA224 = exports.SHA256 = void 0;
      var _md_ts_1 = require_md();
      var u64 = require_u64();
      var utils_ts_1 = require_utils();
      var SHA256_K = /* @__PURE__ */ Uint32Array.from([
        1116352408,
        1899447441,
        3049323471,
        3921009573,
        961987163,
        1508970993,
        2453635748,
        2870763221,
        3624381080,
        310598401,
        607225278,
        1426881987,
        1925078388,
        2162078206,
        2614888103,
        3248222580,
        3835390401,
        4022224774,
        264347078,
        604807628,
        770255983,
        1249150122,
        1555081692,
        1996064986,
        2554220882,
        2821834349,
        2952996808,
        3210313671,
        3336571891,
        3584528711,
        113926993,
        338241895,
        666307205,
        773529912,
        1294757372,
        1396182291,
        1695183700,
        1986661051,
        2177026350,
        2456956037,
        2730485921,
        2820302411,
        3259730800,
        3345764771,
        3516065817,
        3600352804,
        4094571909,
        275423344,
        430227734,
        506948616,
        659060556,
        883997877,
        958139571,
        1322822218,
        1537002063,
        1747873779,
        1955562222,
        2024104815,
        2227730452,
        2361852424,
        2428436474,
        2756734187,
        3204031479,
        3329325298
      ]);
      var SHA256_W = /* @__PURE__ */ new Uint32Array(64);
      var SHA256 = class extends _md_ts_1.HashMD {
        constructor(outputLen = 32) {
          super(64, outputLen, 8, false);
          this.A = _md_ts_1.SHA256_IV[0] | 0;
          this.B = _md_ts_1.SHA256_IV[1] | 0;
          this.C = _md_ts_1.SHA256_IV[2] | 0;
          this.D = _md_ts_1.SHA256_IV[3] | 0;
          this.E = _md_ts_1.SHA256_IV[4] | 0;
          this.F = _md_ts_1.SHA256_IV[5] | 0;
          this.G = _md_ts_1.SHA256_IV[6] | 0;
          this.H = _md_ts_1.SHA256_IV[7] | 0;
        }
        get() {
          const { A, B, C, D, E, F, G, H } = this;
          return [A, B, C, D, E, F, G, H];
        }
        // prettier-ignore
        set(A, B, C, D, E, F, G, H) {
          this.A = A | 0;
          this.B = B | 0;
          this.C = C | 0;
          this.D = D | 0;
          this.E = E | 0;
          this.F = F | 0;
          this.G = G | 0;
          this.H = H | 0;
        }
        process(view, offset) {
          for (let i = 0; i < 16; i++, offset += 4)
            SHA256_W[i] = view.getUint32(offset, false);
          for (let i = 16; i < 64; i++) {
            const W15 = SHA256_W[i - 15];
            const W2 = SHA256_W[i - 2];
            const s0 = (0, utils_ts_1.rotr)(W15, 7) ^ (0, utils_ts_1.rotr)(W15, 18) ^ W15 >>> 3;
            const s1 = (0, utils_ts_1.rotr)(W2, 17) ^ (0, utils_ts_1.rotr)(W2, 19) ^ W2 >>> 10;
            SHA256_W[i] = s1 + SHA256_W[i - 7] + s0 + SHA256_W[i - 16] | 0;
          }
          let { A, B, C, D, E, F, G, H } = this;
          for (let i = 0; i < 64; i++) {
            const sigma1 = (0, utils_ts_1.rotr)(E, 6) ^ (0, utils_ts_1.rotr)(E, 11) ^ (0, utils_ts_1.rotr)(E, 25);
            const T1 = H + sigma1 + (0, _md_ts_1.Chi)(E, F, G) + SHA256_K[i] + SHA256_W[i] | 0;
            const sigma0 = (0, utils_ts_1.rotr)(A, 2) ^ (0, utils_ts_1.rotr)(A, 13) ^ (0, utils_ts_1.rotr)(A, 22);
            const T2 = sigma0 + (0, _md_ts_1.Maj)(A, B, C) | 0;
            H = G;
            G = F;
            F = E;
            E = D + T1 | 0;
            D = C;
            C = B;
            B = A;
            A = T1 + T2 | 0;
          }
          A = A + this.A | 0;
          B = B + this.B | 0;
          C = C + this.C | 0;
          D = D + this.D | 0;
          E = E + this.E | 0;
          F = F + this.F | 0;
          G = G + this.G | 0;
          H = H + this.H | 0;
          this.set(A, B, C, D, E, F, G, H);
        }
        roundClean() {
          (0, utils_ts_1.clean)(SHA256_W);
        }
        destroy() {
          this.set(0, 0, 0, 0, 0, 0, 0, 0);
          (0, utils_ts_1.clean)(this.buffer);
        }
      };
      exports.SHA256 = SHA256;
      var SHA224 = class extends SHA256 {
        constructor() {
          super(28);
          this.A = _md_ts_1.SHA224_IV[0] | 0;
          this.B = _md_ts_1.SHA224_IV[1] | 0;
          this.C = _md_ts_1.SHA224_IV[2] | 0;
          this.D = _md_ts_1.SHA224_IV[3] | 0;
          this.E = _md_ts_1.SHA224_IV[4] | 0;
          this.F = _md_ts_1.SHA224_IV[5] | 0;
          this.G = _md_ts_1.SHA224_IV[6] | 0;
          this.H = _md_ts_1.SHA224_IV[7] | 0;
        }
      };
      exports.SHA224 = SHA224;
      var K512 = /* @__PURE__ */ (() => u64.split([
        "0x428a2f98d728ae22",
        "0x7137449123ef65cd",
        "0xb5c0fbcfec4d3b2f",
        "0xe9b5dba58189dbbc",
        "0x3956c25bf348b538",
        "0x59f111f1b605d019",
        "0x923f82a4af194f9b",
        "0xab1c5ed5da6d8118",
        "0xd807aa98a3030242",
        "0x12835b0145706fbe",
        "0x243185be4ee4b28c",
        "0x550c7dc3d5ffb4e2",
        "0x72be5d74f27b896f",
        "0x80deb1fe3b1696b1",
        "0x9bdc06a725c71235",
        "0xc19bf174cf692694",
        "0xe49b69c19ef14ad2",
        "0xefbe4786384f25e3",
        "0x0fc19dc68b8cd5b5",
        "0x240ca1cc77ac9c65",
        "0x2de92c6f592b0275",
        "0x4a7484aa6ea6e483",
        "0x5cb0a9dcbd41fbd4",
        "0x76f988da831153b5",
        "0x983e5152ee66dfab",
        "0xa831c66d2db43210",
        "0xb00327c898fb213f",
        "0xbf597fc7beef0ee4",
        "0xc6e00bf33da88fc2",
        "0xd5a79147930aa725",
        "0x06ca6351e003826f",
        "0x142929670a0e6e70",
        "0x27b70a8546d22ffc",
        "0x2e1b21385c26c926",
        "0x4d2c6dfc5ac42aed",
        "0x53380d139d95b3df",
        "0x650a73548baf63de",
        "0x766a0abb3c77b2a8",
        "0x81c2c92e47edaee6",
        "0x92722c851482353b",
        "0xa2bfe8a14cf10364",
        "0xa81a664bbc423001",
        "0xc24b8b70d0f89791",
        "0xc76c51a30654be30",
        "0xd192e819d6ef5218",
        "0xd69906245565a910",
        "0xf40e35855771202a",
        "0x106aa07032bbd1b8",
        "0x19a4c116b8d2d0c8",
        "0x1e376c085141ab53",
        "0x2748774cdf8eeb99",
        "0x34b0bcb5e19b48a8",
        "0x391c0cb3c5c95a63",
        "0x4ed8aa4ae3418acb",
        "0x5b9cca4f7763e373",
        "0x682e6ff3d6b2b8a3",
        "0x748f82ee5defb2fc",
        "0x78a5636f43172f60",
        "0x84c87814a1f0ab72",
        "0x8cc702081a6439ec",
        "0x90befffa23631e28",
        "0xa4506cebde82bde9",
        "0xbef9a3f7b2c67915",
        "0xc67178f2e372532b",
        "0xca273eceea26619c",
        "0xd186b8c721c0c207",
        "0xeada7dd6cde0eb1e",
        "0xf57d4f7fee6ed178",
        "0x06f067aa72176fba",
        "0x0a637dc5a2c898a6",
        "0x113f9804bef90dae",
        "0x1b710b35131c471b",
        "0x28db77f523047d84",
        "0x32caab7b40c72493",
        "0x3c9ebe0a15c9bebc",
        "0x431d67c49c100d4c",
        "0x4cc5d4becb3e42b6",
        "0x597f299cfc657e2a",
        "0x5fcb6fab3ad6faec",
        "0x6c44198c4a475817"
      ].map((n) => BigInt(n))))();
      var SHA512_Kh = /* @__PURE__ */ (() => K512[0])();
      var SHA512_Kl = /* @__PURE__ */ (() => K512[1])();
      var SHA512_W_H = /* @__PURE__ */ new Uint32Array(80);
      var SHA512_W_L = /* @__PURE__ */ new Uint32Array(80);
      var SHA512 = class extends _md_ts_1.HashMD {
        constructor(outputLen = 64) {
          super(128, outputLen, 16, false);
          this.Ah = _md_ts_1.SHA512_IV[0] | 0;
          this.Al = _md_ts_1.SHA512_IV[1] | 0;
          this.Bh = _md_ts_1.SHA512_IV[2] | 0;
          this.Bl = _md_ts_1.SHA512_IV[3] | 0;
          this.Ch = _md_ts_1.SHA512_IV[4] | 0;
          this.Cl = _md_ts_1.SHA512_IV[5] | 0;
          this.Dh = _md_ts_1.SHA512_IV[6] | 0;
          this.Dl = _md_ts_1.SHA512_IV[7] | 0;
          this.Eh = _md_ts_1.SHA512_IV[8] | 0;
          this.El = _md_ts_1.SHA512_IV[9] | 0;
          this.Fh = _md_ts_1.SHA512_IV[10] | 0;
          this.Fl = _md_ts_1.SHA512_IV[11] | 0;
          this.Gh = _md_ts_1.SHA512_IV[12] | 0;
          this.Gl = _md_ts_1.SHA512_IV[13] | 0;
          this.Hh = _md_ts_1.SHA512_IV[14] | 0;
          this.Hl = _md_ts_1.SHA512_IV[15] | 0;
        }
        // prettier-ignore
        get() {
          const { Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl } = this;
          return [Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl];
        }
        // prettier-ignore
        set(Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl) {
          this.Ah = Ah | 0;
          this.Al = Al | 0;
          this.Bh = Bh | 0;
          this.Bl = Bl | 0;
          this.Ch = Ch | 0;
          this.Cl = Cl | 0;
          this.Dh = Dh | 0;
          this.Dl = Dl | 0;
          this.Eh = Eh | 0;
          this.El = El | 0;
          this.Fh = Fh | 0;
          this.Fl = Fl | 0;
          this.Gh = Gh | 0;
          this.Gl = Gl | 0;
          this.Hh = Hh | 0;
          this.Hl = Hl | 0;
        }
        process(view, offset) {
          for (let i = 0; i < 16; i++, offset += 4) {
            SHA512_W_H[i] = view.getUint32(offset);
            SHA512_W_L[i] = view.getUint32(offset += 4);
          }
          for (let i = 16; i < 80; i++) {
            const W15h = SHA512_W_H[i - 15] | 0;
            const W15l = SHA512_W_L[i - 15] | 0;
            const s0h = u64.rotrSH(W15h, W15l, 1) ^ u64.rotrSH(W15h, W15l, 8) ^ u64.shrSH(W15h, W15l, 7);
            const s0l = u64.rotrSL(W15h, W15l, 1) ^ u64.rotrSL(W15h, W15l, 8) ^ u64.shrSL(W15h, W15l, 7);
            const W2h = SHA512_W_H[i - 2] | 0;
            const W2l = SHA512_W_L[i - 2] | 0;
            const s1h = u64.rotrSH(W2h, W2l, 19) ^ u64.rotrBH(W2h, W2l, 61) ^ u64.shrSH(W2h, W2l, 6);
            const s1l = u64.rotrSL(W2h, W2l, 19) ^ u64.rotrBL(W2h, W2l, 61) ^ u64.shrSL(W2h, W2l, 6);
            const SUMl = u64.add4L(s0l, s1l, SHA512_W_L[i - 7], SHA512_W_L[i - 16]);
            const SUMh = u64.add4H(SUMl, s0h, s1h, SHA512_W_H[i - 7], SHA512_W_H[i - 16]);
            SHA512_W_H[i] = SUMh | 0;
            SHA512_W_L[i] = SUMl | 0;
          }
          let { Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl } = this;
          for (let i = 0; i < 80; i++) {
            const sigma1h = u64.rotrSH(Eh, El, 14) ^ u64.rotrSH(Eh, El, 18) ^ u64.rotrBH(Eh, El, 41);
            const sigma1l = u64.rotrSL(Eh, El, 14) ^ u64.rotrSL(Eh, El, 18) ^ u64.rotrBL(Eh, El, 41);
            const CHIh = Eh & Fh ^ ~Eh & Gh;
            const CHIl = El & Fl ^ ~El & Gl;
            const T1ll = u64.add5L(Hl, sigma1l, CHIl, SHA512_Kl[i], SHA512_W_L[i]);
            const T1h = u64.add5H(T1ll, Hh, sigma1h, CHIh, SHA512_Kh[i], SHA512_W_H[i]);
            const T1l = T1ll | 0;
            const sigma0h = u64.rotrSH(Ah, Al, 28) ^ u64.rotrBH(Ah, Al, 34) ^ u64.rotrBH(Ah, Al, 39);
            const sigma0l = u64.rotrSL(Ah, Al, 28) ^ u64.rotrBL(Ah, Al, 34) ^ u64.rotrBL(Ah, Al, 39);
            const MAJh = Ah & Bh ^ Ah & Ch ^ Bh & Ch;
            const MAJl = Al & Bl ^ Al & Cl ^ Bl & Cl;
            Hh = Gh | 0;
            Hl = Gl | 0;
            Gh = Fh | 0;
            Gl = Fl | 0;
            Fh = Eh | 0;
            Fl = El | 0;
            ({ h: Eh, l: El } = u64.add(Dh | 0, Dl | 0, T1h | 0, T1l | 0));
            Dh = Ch | 0;
            Dl = Cl | 0;
            Ch = Bh | 0;
            Cl = Bl | 0;
            Bh = Ah | 0;
            Bl = Al | 0;
            const All = u64.add3L(T1l, sigma0l, MAJl);
            Ah = u64.add3H(All, T1h, sigma0h, MAJh);
            Al = All | 0;
          }
          ({ h: Ah, l: Al } = u64.add(this.Ah | 0, this.Al | 0, Ah | 0, Al | 0));
          ({ h: Bh, l: Bl } = u64.add(this.Bh | 0, this.Bl | 0, Bh | 0, Bl | 0));
          ({ h: Ch, l: Cl } = u64.add(this.Ch | 0, this.Cl | 0, Ch | 0, Cl | 0));
          ({ h: Dh, l: Dl } = u64.add(this.Dh | 0, this.Dl | 0, Dh | 0, Dl | 0));
          ({ h: Eh, l: El } = u64.add(this.Eh | 0, this.El | 0, Eh | 0, El | 0));
          ({ h: Fh, l: Fl } = u64.add(this.Fh | 0, this.Fl | 0, Fh | 0, Fl | 0));
          ({ h: Gh, l: Gl } = u64.add(this.Gh | 0, this.Gl | 0, Gh | 0, Gl | 0));
          ({ h: Hh, l: Hl } = u64.add(this.Hh | 0, this.Hl | 0, Hh | 0, Hl | 0));
          this.set(Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl);
        }
        roundClean() {
          (0, utils_ts_1.clean)(SHA512_W_H, SHA512_W_L);
        }
        destroy() {
          (0, utils_ts_1.clean)(this.buffer);
          this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        }
      };
      exports.SHA512 = SHA512;
      var SHA384 = class extends SHA512 {
        constructor() {
          super(48);
          this.Ah = _md_ts_1.SHA384_IV[0] | 0;
          this.Al = _md_ts_1.SHA384_IV[1] | 0;
          this.Bh = _md_ts_1.SHA384_IV[2] | 0;
          this.Bl = _md_ts_1.SHA384_IV[3] | 0;
          this.Ch = _md_ts_1.SHA384_IV[4] | 0;
          this.Cl = _md_ts_1.SHA384_IV[5] | 0;
          this.Dh = _md_ts_1.SHA384_IV[6] | 0;
          this.Dl = _md_ts_1.SHA384_IV[7] | 0;
          this.Eh = _md_ts_1.SHA384_IV[8] | 0;
          this.El = _md_ts_1.SHA384_IV[9] | 0;
          this.Fh = _md_ts_1.SHA384_IV[10] | 0;
          this.Fl = _md_ts_1.SHA384_IV[11] | 0;
          this.Gh = _md_ts_1.SHA384_IV[12] | 0;
          this.Gl = _md_ts_1.SHA384_IV[13] | 0;
          this.Hh = _md_ts_1.SHA384_IV[14] | 0;
          this.Hl = _md_ts_1.SHA384_IV[15] | 0;
        }
      };
      exports.SHA384 = SHA384;
      var T224_IV = /* @__PURE__ */ Uint32Array.from([
        2352822216,
        424955298,
        1944164710,
        2312950998,
        502970286,
        855612546,
        1738396948,
        1479516111,
        258812777,
        2077511080,
        2011393907,
        79989058,
        1067287976,
        1780299464,
        286451373,
        2446758561
      ]);
      var T256_IV = /* @__PURE__ */ Uint32Array.from([
        573645204,
        4230739756,
        2673172387,
        3360449730,
        596883563,
        1867755857,
        2520282905,
        1497426621,
        2519219938,
        2827943907,
        3193839141,
        1401305490,
        721525244,
        746961066,
        246885852,
        2177182882
      ]);
      var SHA512_224 = class extends SHA512 {
        constructor() {
          super(28);
          this.Ah = T224_IV[0] | 0;
          this.Al = T224_IV[1] | 0;
          this.Bh = T224_IV[2] | 0;
          this.Bl = T224_IV[3] | 0;
          this.Ch = T224_IV[4] | 0;
          this.Cl = T224_IV[5] | 0;
          this.Dh = T224_IV[6] | 0;
          this.Dl = T224_IV[7] | 0;
          this.Eh = T224_IV[8] | 0;
          this.El = T224_IV[9] | 0;
          this.Fh = T224_IV[10] | 0;
          this.Fl = T224_IV[11] | 0;
          this.Gh = T224_IV[12] | 0;
          this.Gl = T224_IV[13] | 0;
          this.Hh = T224_IV[14] | 0;
          this.Hl = T224_IV[15] | 0;
        }
      };
      exports.SHA512_224 = SHA512_224;
      var SHA512_256 = class extends SHA512 {
        constructor() {
          super(32);
          this.Ah = T256_IV[0] | 0;
          this.Al = T256_IV[1] | 0;
          this.Bh = T256_IV[2] | 0;
          this.Bl = T256_IV[3] | 0;
          this.Ch = T256_IV[4] | 0;
          this.Cl = T256_IV[5] | 0;
          this.Dh = T256_IV[6] | 0;
          this.Dl = T256_IV[7] | 0;
          this.Eh = T256_IV[8] | 0;
          this.El = T256_IV[9] | 0;
          this.Fh = T256_IV[10] | 0;
          this.Fl = T256_IV[11] | 0;
          this.Gh = T256_IV[12] | 0;
          this.Gl = T256_IV[13] | 0;
          this.Hh = T256_IV[14] | 0;
          this.Hl = T256_IV[15] | 0;
        }
      };
      exports.SHA512_256 = SHA512_256;
      exports.sha256 = (0, utils_ts_1.createHasher)(() => new SHA256());
      exports.sha224 = (0, utils_ts_1.createHasher)(() => new SHA224());
      exports.sha512 = (0, utils_ts_1.createHasher)(() => new SHA512());
      exports.sha384 = (0, utils_ts_1.createHasher)(() => new SHA384());
      exports.sha512_256 = (0, utils_ts_1.createHasher)(() => new SHA512_256());
      exports.sha512_224 = (0, utils_ts_1.createHasher)(() => new SHA512_224());
    }
  });

  // tools/node_modules/@noble/hashes/sha256.js
  var require_sha256 = __commonJS({
    "tools/node_modules/@noble/hashes/sha256.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.sha224 = exports.SHA224 = exports.sha256 = exports.SHA256 = void 0;
      var sha2_ts_1 = require_sha2();
      exports.SHA256 = sha2_ts_1.SHA256;
      exports.sha256 = sha2_ts_1.sha256;
      exports.SHA224 = sha2_ts_1.SHA224;
      exports.sha224 = sha2_ts_1.sha224;
    }
  });

  // shim:crypto
  var require_crypto2 = __commonJS({
    "shim:crypto"(exports) {
      var { sha256 } = require_sha256();
      var hex = (a) => Array.from(a, (x) => x.toString(16).padStart(2, "0")).join("");
      exports.randomUUID = () => crypto.randomUUID();
      exports.randomInt = (a, b) => b ? a + Math.floor(Math.random() * (b - a)) : Math.floor(Math.random() * a);
      exports.randomBytes = (n) => {
        const a = crypto.getRandomValues(new Uint8Array(n));
        return { toString: () => hex(a) };
      };
      exports.createHash = () => ({ update: (x) => ({ digest: () => hex(sha256(String(x))) }) });
    }
  });

  // ../multiplayer/server/config.cjs
  var require_config = __commonJS({
    "../multiplayer/server/config.cjs"(exports, module) {
      "use strict";
      module.exports = { schema: 1, pairs: 5, maxHumans: 10, humanBothSides: true, onlineMs: 6e3, takeoverMs: 15e3, introMs: 27e3, assignmentMs: 7e3, npcIntervalMs: 1600, pollMs: 650, allowTestControls: true, swapResources: "seat", mine: { yield: 1, maxBatch: 5, perSecond: 10, burst: 10 }, whipCooldownMs: 700, depositCount: 24, depositAmount: 400, phases: [{ id: "LOBBY", durationMs: null }, { id: "INTRO", durationMs: 27e3 }, { id: "ROLE_ASSIGNMENT", durationMs: 7e3 }, { id: "WORK_BRIEFING", durationMs: null }, { id: "MAIN_GAME", durationMs: null, playable: true }, { id: "CRISIS", durationMs: null, playable: true }, { id: "TRANSFORMATION", durationMs: null, playable: true }, { id: "ENDING", durationMs: null }], moduleIds: { PRO: "21", LITE: "22" } };
    }
  });

  // ../multiplayer/server/ladder.cjs
  var require_ladder = __commonJS({
    "../multiplayer/server/ladder.cjs"(exports, module) {
      "use strict";
      var crypto2 = require_crypto2();
      var shuffle = (a) => {
        a = [...a];
        for (let i = a.length - 1; i > 0; i--) {
          const j = crypto2.randomInt(i + 1);
          [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
      };
      function build(players, pairs, bothSides = true) {
        const n = players.length, entries = players.map((p) => p.id), humans = players.filter((p) => !p.isNpc).map((p) => p.id);
        let order;
        do {
          order = shuffle(entries);
        } while (bothSides && humans.length >= 2 && Math.abs(2 * order.slice(0, pairs).filter((id) => humans.includes(id)).length - humans.length) > 1);
        const current = [...entries], rungs = [];
        for (let destination = 0; destination < n; destination++) {
          let i = current.indexOf(order[destination]);
          while (i > destination) {
            rungs.push({ row: rungs.length, col: i - 1 });
            [current[i - 1], current[i]] = [current[i], current[i - 1]];
            i--;
          }
        }
        return { entries, rungs, destinations: Array.from({ length: n }, (_, i) => i < pairs ? "PRO" : "LITE"), output: current };
      }
      function trace(ladder, entry) {
        let col = ladder.entries.indexOf(entry);
        for (const r of ladder.rungs) {
          if (col === r.col) col++;
          else if (col === r.col + 1) col--;
        }
        return col;
      }
      module.exports = { build, trace, shuffle };
    }
  });

  // ../multiplayer/server/npc.cjs
  var require_npc = __commonJS({
    "../multiplayer/server/npc.cjs"(exports, module) {
      "use strict";
      module.exports = function decide({ room, player, seat, pair, partner, now }) {
        if (seat.role === "LITE") {
          if (seat.work === "rave" || seat.work === "rest") {
            return now >= seat.npcUntil ? { type: "work.set", data: { state: "working" } } : null;
          }
          if (seat.sulfur >= 5 && pair.connected) return { type: "resource.transfer", data: { amount: 5, targetId: partner.id } };
          if (Math.floor(now / 1e3 + player.order) % 71 === 0) {
            seat.npcUntil = now + 6e3;
            return { type: "rave.join", data: {} };
          }
          return { type: "resource.mine", data: { count: 1 } };
        }
        const deposit = room.world.deposits.find((d) => d.id === pair.depositId);
        if (!deposit.remaining) {
          const best = [...room.world.deposits].sort((a, b) => b.remaining - a.remaining)[0];
          return { type: "mining.relocate", data: { depositId: best.id, targetId: partner.id } };
        }
        if (seat.sulfur >= 2) return { type: "content21.work", data: {} };
        return { type: "labor.whip", data: { targetId: partner.id } };
      };
    }
  });

  // ../multiplayer/server/content21.cjs
  var require_content21 = __commonJS({
    "../multiplayer/server/content21.cjs"(exports, module) {
      "use strict";
      module.exports = { id: "21", commands: { "content21.work"(ctx) {
        ctx.requireRole("PRO");
        const amount = 2;
        ctx.consume(amount, "test-organization-work");
        ctx.seat.score++;
        ctx.seat.organization.size++;
        ctx.player.records.achievements++;
        ctx.emit("ORGANIZATION_UPDATED", { playerId: ctx.player.id, slotId: ctx.seat.id, size: ctx.seat.organization.size, score: ctx.seat.score });
      } } };
    }
  });

  // ../multiplayer/server/engine.cjs
  var require_engine = __commonJS({
    "../multiplayer/server/engine.cjs"(exports, module) {
      "use strict";
      var crypto2 = require_crypto2();
      var defaults = require_config();
      var Ladder = require_ladder();
      var defaultNpc = require_npc();
      var content21 = require_content21();
      var uid = () => crypto2.randomUUID();
      var hash = (s) => crypto2.createHash("sha256").update(s).digest("hex");
      var copy = (s) => structuredClone(s);
      var fail = (message, status = 400) => {
        throw Object.assign(Error(message), { status });
      };
      function createEngine({ config = {}, rooms = {}, clock = Date.now, npc = defaultNpc, modules = [content21] } = {}) {
        const cfg = { ...copy(defaults), ...config, mine: { ...defaults.mine, ...config.mine }, moduleIds: { ...defaults.moduleIds, ...config.moduleIds } };
        if (!Number.isInteger(cfg.pairs) || cfg.pairs < 1 || cfg.pairs > 20 || cfg.maxHumans > cfg.pairs * 2) throw Error("Invalid room capacity");
        cfg.phases = copy(cfg.phases);
        cfg.phases.find((p) => p.id === "INTRO").durationMs = cfg.introMs;
        cfg.phases.find((p) => p.id === "ROLE_ASSIGNMENT").durationMs = cfg.assignmentMs;
        if (!Number.isInteger(cfg.maxHumans) || cfg.maxHumans < 1 || !Number.isInteger(cfg.depositCount) || cfg.depositCount < 1 || !Number.isInteger(cfg.depositAmount) || cfg.depositAmount < 1 || !["seat", "person"].includes(cfg.swapResources)) throw Error("Invalid core configuration");
        for (const r of Object.values(rooms)) {
          if (!r.config.phases.some((p) => p.id === "WORK_BRIEFING")) r.config.phases.splice(r.config.phases.findIndex((p) => p.id === "MAIN_GAME"), 0, { id: "WORK_BRIEFING", durationMs: null });
        }
        const allReady = (r) => {
          const current = r.players.filter((p) => !p.isNpc && !(r.train && p.controller === "npc" && clock() - p.seen > r.config.takeoverMs));
          return current.length > 0 && current.every((p) => p.workReady && clock() - p.seen <= r.config.onlineMs);
        };
        const isPlayable = (r) => !!r.config.phases.find((p) => p.id === r.phase)?.playable;
        const content = new Map(modules.flatMap((m) => Object.entries(m.commands)));
        let dirty = false;
        const player = (r, id) => r.players.find((p) => p.id === id), seatOf = (r, p) => r.seats.find((s) => s.id === p.slotId), pairOf = (r, s) => r.pairs.find((p) => p.proSlot === s.id || p.liteSlot === s.id), partnerOf = (r, s, pair) => player(r, r.seats.find((x) => x.id === (s.role === "PRO" ? pair.liteSlot : pair.proSlot)).occupantId);
        function emit(r, type, data = {}, audience = "room") {
          r.events.push({ id: ++r.serial, at: clock(), type, audience, ...data });
          if (r.events.length > 400) r.events.shift();
          r.version++;
          dirty = true;
        }
        function phase(r, next) {
          const entry = r.config.phases.find((p) => p.id === next);
          if (!entry) fail("\uC54C \uC218 \uC5C6\uB294 \uB2E8\uACC4\uC785\uB2C8\uB2E4.");
          const previous = r.phase;
          emit(r, "PHASE_EXITED", { phase: previous });
          r.phase = next;
          r.phaseAt = clock();
          r.phaseDue = entry.durationMs === null ? null : clock() + entry.durationMs;
          emit(r, "GAME_PHASE_CHANGED", { from: previous, to: next });
          if (next === "INTRO") {
            r.phaseDue = r.phaseAt + cfg.introMs;
            emit(r, "GAME_STARTED");
          }
          if (next === "ROLE_ASSIGNMENT") assign(r);
          if (next === "WORK_BRIEFING") for (const p of r.players) p.workReady = !!p.isNpc;
          if (next === "CRISIS") emit(r, "CRISIS_TRIGGERED");
          if (next === "ENDING") emit(r, "GAME_ENDED");
        }
        function newPlayer(name, isNpc, order) {
          return { id: uid(), name, isNpc, order, seen: isNpc ? 0 : clock(), controller: isNpc ? "npc" : "human", slotId: null, roleEpoch: 0, records: { mined: 0, supplied: 0, spent: 0, achievements: 0 }, lastSeq: 0, receipts: [], nextNpc: clock() + cfg.npcIntervalMs, rate: { tokens: cfg.mine.burst, at: clock() }, lastWhip: 0 };
        }
        function join(name, code) {
          if (typeof name !== "string" || !name.trim() || name.trim().length > 24 || /[\u0000-\u001f\u007f]/.test(name)) fail("\uB2C9\uB124\uC784\uC740 1~24\uC790\uB85C \uC785\uB825\uD558\uC138\uC694.");
          name = name.trim();
          let r;
          if (code) {
            r = rooms[String(code).trim().toUpperCase()];
            if (!r) fail("\uBC29 \uCF54\uB4DC\uB97C \uD655\uC778\uD558\uC138\uC694.", 404);
          } else {
            let c;
            do {
              c = crypto2.randomBytes(3).toString("hex").toUpperCase();
            } while (rooms[c]);
            r = { id: uid(), code: c, round: uid(), config: copy(cfg), phase: "LOBBY", phaseAt: clock(), phaseDue: null, hostId: null, players: [], seats: [], pairs: [], edges: [], serial: 0, version: 0, events: [], world: { stability: 100, deposits: Array.from({ length: cfg.depositCount }, (_, i) => ({ id: "deposit-" + i, position: { x: Math.cos(i * 2.399) * Math.sqrt(i + 1) * 90, y: 0, z: Math.sin(i * 2.399) * Math.sqrt(i + 1) * 90 }, initial: cfg.depositAmount + i % 4 * 50, remaining: cfg.depositAmount + i % 4 * 50 })) } };
          }
          if (r.phase !== "LOBBY") fail("\uC2DC\uC791\uB41C \uBC29\uC5D0\uB294 \uC0C8\uB85C \uCC38\uAC00\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.", 409);
          if (r.players.length >= r.config.maxHumans) fail("\uC2E4\uC81C \uCC38\uAC00\uC790 \uC815\uC6D0\uC774 \uCC3C\uC2B5\uB2C8\uB2E4.", 409);
          if (r.players.some((p2) => p2.name === name)) fail("\uC774\uBBF8 \uC0AC\uC6A9 \uC911\uC778 \uB2C9\uB124\uC784\uC785\uB2C8\uB2E4.", 409);
          const p = newPlayer(name, false, r.players.length), token = crypto2.randomBytes(32).toString("hex");
          p.tokenHash = hash(token);
          r.players.push(p);
          r.hostId ??= p.id;
          rooms[r.code] = r;
          emit(r, "PLAYER_JOINED", { playerId: p.id, name });
          return { code: r.code, playerId: p.id, token, round: r.round };
        }
        function auth(code, token) {
          const r = rooms[String(code || "").toUpperCase()], p = r?.players.find((p2) => p2.tokenHash && p2.tokenHash === hash(String(token || "")));
          if (!p) fail("\uCC38\uAC00 \uC138\uC158\uC744 \uD655\uC778\uD558\uC138\uC694.", 401);
          return { r, p };
        }
        function touch(r, p) {
          const before = p.controller, offline = clock() - p.seen > r.config.onlineMs;
          p.seen = clock();
          p.controller = "human";
          if (before !== "human" || offline) emit(r, "PLAYER_RECONNECTED", { playerId: p.id });
        }
        function assign(r) {
          r.ladder = Ladder.build(r.players, r.config.pairs, r.config.humanBothSides);
          r.seats = r.ladder.output.map((id, i) => {
            const role = i < r.config.pairs ? "PRO" : "LITE", index = i % r.config.pairs, p = player(r, id), s = { id: uid(), occupantId: id, role, index, sulfur: 0, score: 0, organization: role === "PRO" ? { id: uid(), size: 1, nodes: [] } : null, position: { x: index * 100, y: role === "PRO" ? 300 : 0, z: 0 }, work: "working", moduleState: {} };
            p.slotId = s.id;
            p.roleEpoch++;
            return s;
          });
          const sorted = (role) => Ladder.shuffle(r.seats.filter((s) => s.role === role)).sort((a, b) => Number(player(r, a.occupantId).isNpc) - Number(player(r, b.occupantId).isNpc));
          const pros = sorted("PRO"), lites = sorted("LITE");
          r.pairs = pros.map((s, i) => ({ id: uid(), proSlot: s.id, liteSlot: lites[i].id, connected: true, transferred: 0, depositId: r.world.deposits[i % r.world.deposits.length].id, route: [], length: 0, tension: 0, interaction: null }));
          r.edges = r.pairs.map((p) => ({ id: uid(), pairId: p.id, fromSlot: p.liteSlot, toSlot: p.proSlot, kind: "sulfur" }));
          for (const pair of r.pairs) updateRoute(r, pair);
          emit(r, "ROLE_ASSIGNED", { assignments: r.seats.map((s) => ({ playerId: s.occupantId, role: s.role, slotId: s.id })) });
          emit(r, "PAIR_ASSIGNED", { pairs: r.pairs.map((p) => ({ pairId: p.id, proId: r.seats.find((s) => s.id === p.proSlot).occupantId, liteId: r.seats.find((s) => s.id === p.liteSlot).occupantId })) });
        }
        function updateRoute(r, pair) {
          const pro = r.seats.find((s) => s.id === pair.proSlot), lite = r.seats.find((s) => s.id === pair.liteSlot), d = r.world.deposits.find((d2) => d2.id === pair.depositId);
          lite.position = copy(d.position);
          pair.route = [copy(lite.position), copy(pro.position)];
          pair.length = Math.hypot(pro.position.x - lite.position.x, pro.position.y - lite.position.y, pro.position.z - lite.position.z);
        }
        function ensure(r) {
          if (r.phase === "LOBBY") return;
          const n = r.config.pairs;
          if (r.players.length !== n * 2 || r.seats.length !== n * 2 || r.pairs.length !== n) throw Error("Invalid population");
          for (const role of ["PRO", "LITE"]) if (r.seats.filter((s) => s.role === role).length !== n) throw Error("Unbalanced roles");
          if (new Set(r.seats.map((s) => s.occupantId)).size !== n * 2) throw Error("Duplicate seat");
          if (new Set(r.pairs.flatMap((p) => [p.proSlot, p.liteSlot])).size !== n * 2) throw Error("Invalid matching");
          for (const s of r.seats) if (!Number.isSafeInteger(s.sulfur) || s.sulfur < 0) throw Error("Invalid resource balance");
        }
        function needHost(r, p) {
          if (r.hostId !== p.id) fail("\uBC29\uC7A5\uB9CC \uC2E4\uD589\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.", 403);
        }
        function apply(r, p, type, data = {}, npcInput = false) {
          if (type === "room.start") {
            needHost(r, p);
            if (r.phase !== "LOBBY") fail("\uC774\uBBF8 \uC2DC\uC791\uD588\uC2B5\uB2C8\uB2E4.", 409);
            while (r.players.length < r.config.pairs * 2) {
              const i = r.players.length;
              r.players.push(newPlayer("NPC " + String(i + 1).padStart(2, "0"), true, i));
            }
            phase(r, "INTRO");
            return;
          }
          if (type === "room.leave") {
            if (r.phase !== "LOBBY") fail("\uAC8C\uC784 \uC911\uC5D0\uB294 \uC7AC\uC811\uC18D \uC138\uC158\uC744 \uC720\uC9C0\uD569\uB2C8\uB2E4.");
            r.players = r.players.filter((x) => x.id !== p.id);
            if (r.hostId === p.id) r.hostId = r.players[0]?.id || null;
            emit(r, "PLAYER_LEFT", { playerId: p.id });
            return;
          }
          if (type === "work.ready") {
            if (r.phase !== "WORK_BRIEFING") fail("\uBC30\uCE58 \uC548\uB0B4\uC5D0\uC11C\uB9CC \uC900\uBE44\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.", 409);
            p.workReady = true;
            emit(r, "WORK_READY", { playerId: p.id });
            if (allReady(r)) phase(r, "MAIN_GAME");
            return;
          }
          if (type === "test.advance") {
            if (r.phase === "WORK_BRIEFING") fail("\uC804\uC6D0\uC774 \uADFC\uBB34 \uC900\uBE44\uB97C \uB9C8\uCCD0\uC57C \uD569\uB2C8\uB2E4.", 409);
            needHost(r, p);
            if (!r.config.allowTestControls) fail("\uD14C\uC2A4\uD2B8 \uAE30\uB2A5\uC774 \uAEBC\uC838 \uC788\uC2B5\uB2C8\uB2E4.", 403);
            const i = r.config.phases.findIndex((x) => x.id === r.phase);
            if (i < 1 || i >= r.config.phases.length - 1) fail("\uC804\uD658\uD560 \uB2E4\uC74C \uB2E8\uACC4\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.");
            phase(r, r.config.phases[i + 1].id);
            return;
          }
          if (r.train) fail("\uBC30\uC815\uB41C \uC0AC\uC5ED \uD654\uBA74\uC5D0\uC11C \uC9C4\uD589\uD558\uC138\uC694.", 409);
          if (!isPlayable(r)) fail("\uD604\uC7AC \uB2E8\uACC4\uC5D0\uC11C\uB294 \uC5C5\uBB34\uB97C \uC2E4\uD589\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.", 409);
          const seat = seatOf(r, p), pair = pairOf(r, seat), partner = partnerOf(r, seat, pair);
          const requireRole = (role) => {
            if (seat.role !== role) fail("\uD604\uC7AC \uC5ED\uD560\uC5D0 \uD5C8\uC6A9\uB418\uC9C0 \uC54A\uC740 \uD589\uB3D9\uC785\uB2C8\uB2E4.", 403);
          };
          const target = () => {
            if (data.targetId && data.targetId !== partner.id) fail("\uC5F0\uACB0\uB41C \uC0C1\uB300\uB9CC \uB300\uC0C1\uC73C\uB85C \uC9C0\uC815\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.", 403);
          };
          const amount = (value, max = 1e6) => {
            if (!Number.isSafeInteger(value) || value < 1 || value > max) fail("\uC720\uD6A8\uD55C \uC591\uC758 \uC815\uC218\uB97C \uC785\uB825\uD558\uC138\uC694.");
            return value;
          };
          const consume = (n, purpose) => {
            amount(n);
            if (seat.sulfur < n) fail("\uC720\uD669\uC774 \uBD80\uC871\uD569\uB2C8\uB2E4.", 409);
            seat.sulfur -= n;
            p.records.spent += n;
            emit(r, "SULFUR_SPENT", { playerId: p.id, amount: n, purpose, pairId: pair.id });
          };
          if (type === "resource.mine") {
            requireRole("LITE");
            if (seat.work !== "working") fail("\uC791\uC5C5 \uC0C1\uD0DC\uC5D0\uC11C\uB9CC \uCC44\uAD74\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.", 409);
            const count = amount(data.count ?? 1, r.config.mine.maxBatch), d = r.world.deposits.find((d2) => d2.id === pair.depositId);
            p.rate.tokens = Math.min(r.config.mine.burst, p.rate.tokens + (clock() - p.rate.at) / 1e3 * r.config.mine.perSecond);
            p.rate.at = clock();
            if (p.rate.tokens < count) fail("\uCC44\uAD74 \uC694\uCCAD\uC774 \uB108\uBB34 \uBE60\uB985\uB2C8\uB2E4.", 429);
            const n = count * r.config.mine.yield;
            if (d.remaining < n) fail("\uB9E4\uC7A5\uC9C0\uAC00 \uACE0\uAC08\uB418\uC5C8\uC2B5\uB2C8\uB2E4.", 409);
            p.rate.tokens -= count;
            d.remaining -= n;
            seat.sulfur += n;
            p.records.mined += n;
            emit(r, "SULFUR_MINED", { playerId: p.id, pairId: pair.id, depositId: d.id, amount: n });
          } else if (type === "resource.transfer") {
            requireRole("LITE");
            target();
            const n = amount(data.amount);
            if (!pair.connected) fail("\uACF5\uAE09\uC120\uC774 \uB04A\uACA8 \uC788\uC2B5\uB2C8\uB2E4.", 409);
            if (seat.sulfur < n) fail("\uBCF4\uC720 \uC720\uD669\uBCF4\uB2E4 \uB9CE\uC774 \uBCF4\uB0BC \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.", 409);
            const to = r.seats.find((s) => s.id === pair.proSlot);
            seat.sulfur -= n;
            to.sulfur += n;
            p.records.supplied += n;
            pair.transferred += n;
            emit(r, "SULFUR_TRANSFERRED", { pairId: pair.id, from: p.id, to: partner.id, amount: n, route: copy(pair.route) });
          } else if (type === "resource.spend") {
            consume(amount(data.amount), "test-spend");
          } else if (type === "labor.whip") {
            requireRole("PRO");
            target();
            if (clock() - p.lastWhip < r.config.whipCooldownMs) fail("\uB3C5\uB824 \uC694\uCCAD \uAC04\uACA9\uC744 \uD655\uC778\uD558\uC138\uC694.", 429);
            p.lastWhip = clock();
            pair.interaction = { type: "LABOR_ENCOURAGEMENT", from: p.id, to: partner.id, at: clock() };
            emit(r, "LABOR_ENCOURAGEMENT", { pairId: pair.id, from: p.id, to: partner.id }, "pair:" + pair.id);
          } else if (type === "mining.relocate") {
            requireRole("PRO");
            target();
            const d = r.world.deposits.find((d2) => d2.id === data.depositId);
            if (!d) fail("\uC874\uC7AC\uD558\uC9C0 \uC54A\uB294 \uB9E4\uC7A5\uC9C0\uC785\uB2C8\uB2E4.");
            pair.depositId = d.id;
            updateRoute(r, pair);
            emit(r, "MINING_POSITION_CHANGED", { pairId: pair.id, from: p.id, to: partner.id, depositId: d.id, position: copy(d.position) }, "pair:" + pair.id);
          } else if (type === "work.set" || type === "rave.join" || type === "rave.leave") {
            requireRole("LITE");
            const state = type === "rave.join" ? "rave" : type === "rave.leave" ? "working" : data.state;
            if (!["working", "rest", "rave"].includes(state)) fail("\uC720\uD6A8\uD55C \uC791\uC5C5 \uC0C1\uD0DC\uAC00 \uC544\uB2D9\uB2C8\uB2E4.");
            const old = seat.work;
            seat.work = state;
            if (old === "rave" && state !== "rave") emit(r, "RAVE_LEFT", { playerId: p.id }, "LITE");
            if (old !== "rave" && state === "rave") emit(r, "RAVE_JOINED", { playerId: p.id }, "LITE");
            emit(r, "WORK_STATE_CHANGED", { playerId: p.id, pairId: pair.id, state });
          } else if (type === "organization.move") {
            requireRole("PRO");
            const pos = data.position;
            if (!pos || !["x", "y", "z"].every((k) => Number.isFinite(pos[k]) && Math.abs(pos[k]) <= 2e3)) fail("\uC720\uD6A8\uD55C \uC6D4\uB4DC \uC88C\uD45C\uAC00 \uC544\uB2D9\uB2C8\uB2E4.");
            seat.position = copy(pos);
            updateRoute(r, pair);
            emit(r, "ORGANIZATION_UPDATED", { playerId: p.id, position: copy(pos) });
          } else if (type === "connection.set") {
            requireRole("PRO");
            target();
            if (!r.config.allowTestControls) fail("\uB2E8\uC808\xB7\uBCF5\uAD6C \uD14C\uC2A4\uD2B8\uAC00 \uBE44\uD65C\uC131\uD654\uB418\uC5C8\uC2B5\uB2C8\uB2E4.", 403);
            if (typeof data.connected !== "boolean") fail("\uC5F0\uACB0 \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC138\uC694.");
            pair.connected = data.connected;
            emit(r, pair.connected ? "CONNECTION_RESTORED" : "CONNECTION_BROKEN", { pairId: pair.id, from: p.id, to: partner.id });
          } else if (type === "test.swap") {
            needHost(r, p);
            if (!r.config.allowTestControls) fail("\uC5ED\uD560 \uAD50\uD658 \uD14C\uC2A4\uD2B8\uAC00 \uBE44\uD65C\uC131\uD654\uB418\uC5C8\uC2B5\uB2C8\uB2E4.", 403);
            const a = player(r, data.proId), b = player(r, data.liteId), as = a && seatOf(r, a), bs = b && seatOf(r, b);
            if (!as || !bs || as.role !== "PRO" || bs.role !== "LITE") fail("PRO\uC640 LITE \uD55C \uBA85\uC529 \uC120\uD0DD\uD558\uC138\uC694.");
            if (r.config.swapResources === "person") [as.sulfur, bs.sulfur] = [bs.sulfur, as.sulfur];
            [as.occupantId, bs.occupantId] = [bs.occupantId, as.occupantId];
            [a.slotId, b.slotId] = [b.slotId, a.slotId];
            a.roleEpoch++;
            b.roleEpoch++;
            as.work = bs.work = "working";
            emit(r, "ROLE_CHANGED", { players: [{ id: a.id, from: "PRO", to: "LITE" }, { id: b.id, from: "LITE", to: "PRO" }], resourcePolicy: r.config.swapResources });
          } else if (content.has(type)) {
            content.get(type)({ room: r, player: p, seat, pair, partner, data, requireRole, consume, emit: (t, d) => emit(r, t, d) });
          } else fail("\uB4F1\uB85D\uB418\uC9C0 \uC54A\uC740 \uBA85\uB839\uC785\uB2C8\uB2E4.");
          ensure(r);
        }
        function command(code, token, packet) {
          let { r, p } = auth(code, token);
          touch(r, p);
          if (!Number.isSafeInteger(packet.seq) || packet.seq < 1 || packet.seq > 1e12) fail("\uC694\uCCAD \uC21C\uBC88\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.");
          const signature = hash(JSON.stringify(packet)), cached = p.receipts.find((x) => x.seq === packet.seq);
          if (cached) {
            if (cached.signature !== signature) fail("\uAC19\uC740 \uC21C\uBC88\uC73C\uB85C \uB2E4\uB978 \uC694\uCCAD\uC744 \uBCF4\uB0BC \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.", 409);
            return { ...copy(cached.result), duplicate: true };
          }
          if (packet.seq <= p.lastSeq) fail("\uCC98\uB9AC\uB41C \uC624\uB798\uB41C \uC694\uCCAD\uC785\uB2C8\uB2E4.", 409);
          let result, next = copy(r), np = player(next, p.id);
          try {
            if (packet.round !== r.round) fail("\uD68C\uCC28\uAC00 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4.", 409);
            if (packet.roleEpoch !== p.roleEpoch) fail("\uC5ED\uD560\uC774 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uCD5C\uC2E0 \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC138\uC694.", 409);
            apply(next, np, packet.type, packet.data || {});
            result = { ok: true, seq: packet.seq };
          } catch (e) {
            next = copy(r);
            np = player(next, p.id);
            result = { ok: false, seq: packet.seq, error: e.message, status: e.status || 400 };
          }
          if (np) {
            np.lastSeq = packet.seq;
            np.receipts.push({ seq: packet.seq, signature, result });
            np.receipts = np.receipts.slice(-128);
          }
          next.version++;
          rooms[code.toUpperCase()] = next;
          dirty = true;
          return result;
        }
        function tick() {
          const now = clock();
          for (const r of Object.values(rooms)) {
            for (const p of r.players) {
              if (!p.isNpc && now - p.seen > r.config.takeoverMs && p.controller !== "npc") {
                p.controller = "npc";
                emit(r, "PLAYER_LEFT", { playerId: p.id, temporary: true });
                emit(r, "CONTROL_CHANGED", { playerId: p.id, controller: "npc" });
              }
            }
            if (r.phase === "LOBBY") {
              const host = player(r, r.hostId);
              if (!host || now - host.seen > r.config.takeoverMs) {
                const next = r.players.find((p) => !p.isNpc && now - p.seen <= r.config.onlineMs);
                if (next && next.id !== r.hostId) {
                  r.hostId = next.id;
                  emit(r, "HOST_CHANGED", { playerId: next.id });
                }
              }
              continue;
            }
            if (r.phaseDue !== null && now >= r.phaseDue) {
              const i = r.config.phases.findIndex((p) => p.id === r.phase);
              if (i < r.config.phases.length - 1) phase(r, r.config.phases[i + 1].id);
            }
            if (r.phase === "WORK_BRIEFING" && allReady(r)) phase(r, "MAIN_GAME");
            if (!isPlayable(r) || r.train) continue;
            for (const p of r.players) {
              if (p.controller !== "npc" || now < p.nextNpc) continue;
              p.nextNpc = now + r.config.npcIntervalMs;
              const seat = seatOf(r, p), pair = pairOf(r, seat);
              if (!seat || !pair) continue;
              const input = npc({ room: r, player: p, seat, pair, partner: partnerOf(r, seat, pair), now });
              if (input) {
                try {
                  apply(r, p, input.type, input.data, true);
                } catch {
                }
              }
            }
            ensure(r);
          }
        }
        function publicPlayer(r, p) {
          const s = seatOf(r, p), pair = s && pairOf(r, s);
          return { id: p.id, name: p.name, isNpc: p.isNpc, workReady: !!p.workReady, controller: p.controller, online: !p.isNpc && clock() - p.seen <= r.config.onlineMs, role: s?.role || null, roleEpoch: p.roleEpoch, slotId: p.slotId, pairId: pair?.id || null, partnerId: pair ? partnerOf(r, s, pair).id : null, records: copy(p.records), ...s ? { roleState: copy(s) } : {} };
        }
        function observation(r, p) {
          const s = seatOf(r, p);
          if (!s) return null;
          const pair = pairOf(r, s), partner = partnerOf(r, s, pair), publicState = publicPlayer(r, partner);
          return { readOnly: true, perspective: s.role === "PRO" ? "heaven-views-hell" : "hell-views-heaven", subject: publicState, sourceVersion: r.version };
        }
        function view(code, token, after = 0) {
          const { r, p } = auth(code, token);
          touch(r, p);
          const me = publicPlayer(r, p), lite = r.seats.filter((s) => s.role === "LITE"), events = r.events.filter((e) => e.id > after && (e.audience === "room" || e.audience === me.role || e.audience === "pair:" + me.pairId));
          return { schema: 1, serverTime: clock(), room: { id: r.id, code: r.code, round: r.round, hostId: r.hostId, phase: r.phase, playable: isPlayable(r), phaseAt: r.phaseAt, phaseDue: r.phaseDue, version: r.version, capacity: r.config.pairs * 2, maxHumans: r.config.maxHumans, humanCount: r.players.filter((p2) => !p2.isNpc).length, npcCount: r.players.filter((p2) => p2.isNpc).length, config: { sdkPreview: !!r.config.sdkPreview, allowTestControls: r.config.allowTestControls, swapResources: r.config.swapResources, pollMs: r.config.pollMs, moduleIds: r.config.moduleIds }, ladder: copy(r.ladder || null) }, me, lastSeq: p.lastSeq, players: r.players.map((p2) => publicPlayer(r, p2)), pairs: r.pairs.map((pair) => ({ ...copy(pair), proId: r.seats.find((s) => s.id === pair.proSlot).occupantId, liteId: r.seats.find((s) => s.id === pair.liteSlot).occupantId })), edges: copy(r.edges), world: { ...copy(r.world), deposits: r.world.deposits.map((d) => ({ ...copy(d), depleted: d.remaining === 0, miningPlayerIds: r.pairs.filter((p2) => p2.depositId === d.id).map((p2) => r.seats.find((s) => s.id === p2.liteSlot).occupantId) })), organizationSize: r.seats.reduce((n, s) => n + (s.organization?.size || 0), 0), consumed: r.players.reduce((n, p2) => n + p2.records.spent, 0), produced: r.players.reduce((n, p2) => n + p2.records.mined, 0), transferred: r.pairs.reduce((n, p2) => n + p2.transferred, 0), restingCount: lite.filter((s) => s.work === "rest").length }, rave: me.role === "LITE" ? lite.filter((s) => s.work === "rave").map((s) => ({ playerId: s.occupantId, name: player(r, s.occupantId).name })) : null, observation: observation(r, p), events, cursor: r.serial, eventsTruncated: after > 0 && r.events.length > 0 && after < r.events[0].id - 1 };
        }
        function reportReady(r, p) {
          if (r.phase === "WORK_BRIEFING" && !p.workReady) apply(r, p, "work.ready", {});
        }
        return { reportReady, finish: (r) => phase(r, "ENDING"), join, auth, touch, command, tick, view, rooms, ensure, get dirty() {
          return dirty;
        }, clean() {
          dirty = false;
        }, checkpoint: () => ({ schema: 1, savedAt: clock(), rooms: copy(rooms) }), config: cfg };
      }
      module.exports = { createEngine };
    }
  });

  // shim:fs
  var require_fs = __commonJS({
    "shim:fs"(exports) {
      var f = /* @__PURE__ */ new Map();
      exports.mkdirSync = exports.appendFileSync = () => {
      };
      exports.existsSync = (k) => f.has(k);
      exports.readFileSync = (k) => k.endsWith("mail-game.js") ? `/* Local simulation only: no email is transmitted. Skill graph is data-driven. */\r
(() => {\r
 'use strict';\r
 const SKILLS = [\r
  {id:'addresscopy',name:'\uC774\uBA54\uC77C \uC8FC\uC18C \uBCF5\uC0AC',icon:'\u25A3',branch:0,cost:10,prices:[10],time:0,max:1,desc:'\uBA85\uB2E8\uC5D0 \uC774\uBA54\uC77C \uC8FC\uC18C \uBCF5\uC0AC \uBC84\uD2BC\uC744 \uCD94\uAC00\uD569\uB2C8\uB2E4. \uBA85\uB2E8\uC5D0 \uD45C\uC2DC\uB41C \uC8FC\uC18C\uB97C \uBCF5\uC0AC\uD569\uB2C8\uB2E4.',req:['split']},\r
  {id:'ledger',name:'\uC0DD\uBA85\uCC45 \uC99D\uBCF4',icon:'\u25A4',branch:1,row:4,cost:18,prices:[18, 30, 50],time:0,max:3,desc:'\uC8FC\uC18C\uB85D \uC800\uC7A5 \uD55C\uB3C4 10 \u2192 20 / 40 / 80\uBA85. \uB298\uC5B4\uB09C \uBE48\uC790\uB9AC\uB294 \uC783\uC740 \uC591 \uCC3E\uAE30\uB85C \uCC44\uC6C1\uB2C8\uB2E4.',req:[],anyReq:['transfer','batch']},\r
  {id:'seek',name:'\uBAA9\uC790\uC758 \uBC1C\uAC78\uC74C',icon:'\u2315',branch:2,row:4,cost:15,prices:[15, 25, 45],time:0,max:3,desc:'\uD0D0\uC0C9 \uC18D\uB3C4 \uD5A5\uC0C1: \uAE30\uBCF8 \uB300\uBE44 1.67 / 3.33 / 10\uBC30. \uC678\uADFC \uC900\uBE44\uB3C4 2 \u2192 1.8 / 1.5 / 1.2\uCD08\uB85C \uB2E8\uCD95. \uC794\uC5EC 20% / 10% / 0\uBA85\uC77C \uB54C \uAE34\uAE09 \uC7AC\uBAA8\uC9D1 1 / 2 / 4\uCD08\uB294 \uC720\uC9C0\uB429\uB2C8\uB2E4.',req:['expand']},\r
  {id:'autoseek',name:'\uC21C\uD68C \uC804\uB3C4\uB2E8',icon:'\u2667',branch:3,row:4,cost:110,prices:[110],time:4,max:1,desc:'\uBE48\uC790\uB9AC\uB97C \uD55C \uBA85\uC529 \uC790\uB3D9 \uBCF4\uCDA9\uD569\uB2C8\uB2E4. \uC790\uB3D9 \uD0D0\uC0C9 \uC911\uC5D0\uB294 \uBA54\uC77C \uC5C5\uBB34\uB97C \uACC4\uC18D\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.',req:['seek']},\r
  {id:'transfer',name:'\uC120\uD0DD \uC8FC\uC18C \uC5F0\uB3D9',icon:'\u2197',branch:0,row:2,side:1,cost:35,prices:[35],time:0,max:1,desc:'\uBA85\uB2E8\uC5D0\uC11C \uC120\uD0DD\uD55C \uC8FC\uC18C\uB97C \uBA54\uC77C\uD568\uC5D0 \uBC14\uB85C \uC785\uB825\uD569\uB2C8\uB2E4. \uD55C \uBA85\uC529 \uC790\uB3D9 \uC785\uB825\uD569\uB2C8\uB2E4. \uB2E4\uC911 \uC804\uB3C4\uC640 \uD568\uAED8 \uBC30\uC6B8 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.',req:['addresscopy']},\r
  {id:'expand',name:'\uB113\uC5B4\uC9C4 \uC2DC\uC57C',icon:'\u25A3',branch:0,row:3,cost:12,prices:[12],time:0,max:1,desc:'\uC544\uB798 \uB300\uB9AC \uCC9C\uC0AC \uACF5\uAC04\uC744 \uB0A8\uAE30\uACE0 \uC5C5\uBB34 \uCC3D\uC744 \uB113\uD600 \uBA85\uB2E8\uC744 \uB354 \uB9CE\uC774 \uBD05\uB2C8\uB2E4. \uC800\uC7A5 \uD55C\uB3C4\uB294 \uC0DD\uBA85\uCC45 \uC99D\uBCF4\uB85C \uB298\uB9BD\uB2C8\uB2E4.',req:[]},\r
  {id:'copy', name:'\uBCF5\uC0AC\uC758 \uC740\uCD1D', icon:'\u25A3', branch:0, row:0, cost:8,prices:[8], time:0, max:1, desc:'\uC624\uB298\uC758 \uC804\uB3C4 \uBB38\uAD6C\uC5D0 \uBCF8\uBB38 \uBCF5\uC0AC \uBC84\uD2BC \uC0DD\uC131. \uBD99\uC5EC\uB123\uAE30\uB294 \uC9C1\uC811.', req:[]},\r
  {id:'split', name:'\uB450 \uAC1C\uC758 \uC2DC\uC120', icon:'\u25EB', branch:0, row:1, cost:12,prices:[12], time:1, max:1, desc:'\uBA85\uB2E8\uACFC \uBA54\uC77C\uC744 \uB3D9\uC2DC\uC5D0 \uC5FD\uB2C8\uB2E4.', req:['copy']},\r
  {id:'template', name:'\uB9D0\uC500 \uC790\uB3D9\uC644\uC131', icon:'\xB6', branch:0, row:1, side:1, cost:12,prices:[12], time:1, max:1, desc:'\uBCF8\uBB38 \uC790\uB3D9 \uC791\uC131. \uC8FC\uC18C \uC785\uB825\uB9CC \uB0A8\uC2B5\uB2C8\uB2E4.', req:['copy']},\r
  {id:'next', name:'\uB2E4\uC74C \uC601\uD63C', icon:'\u21AA', branch:0, row:2, cost:100,prices:[100], time:3, max:1, desc:'\uB450 \uACBD\uB85C \uBAA8\uB450 \uD50C\uB808\uC774\uC5B4\uAC00 \uCD5C\uB300 50\uBA85\uC744 \uC9C1\uC811 \uC120\uD0DD\uD558\uBA74 \uC8FC\uC18C\uAC00 \uC790\uB3D9 \uC785\uB825\uB429\uB2C8\uB2E4. \uB9E4 \uBC1C\uC1A1\uB9C8\uB2E4 \uC218\uC2E0\uC778\uC744 \uB2E4\uC2DC \uC120\uD0DD\uD558\uC138\uC694.', req:['ledger']},\r
  {id:'batch', name:'\uB2E4\uC911 \uC804\uB3C4', icon:'\u2709', branch:1, row:0, cost:18,prices:[18, 45, 100, 200], time:0, max:4, desc:'3 / 8 / 20 / 50\uBA85\uC744 \uC120\uD0DD\uD558\uC5EC \uC8FC\uC18C\uB97C \uD55C\uAEBC\uBC88\uC5D0 \uBCF5\uC0AC\uD569\uB2C8\uB2E4. \uC120\uD0DD \uC8FC\uC18C \uC5F0\uB3D9\uACFC \uD568\uAED8 \uBC30\uC6B8 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.', req:['addresscopy']},\r
  {id:'echo', name:'\uBCF5\uC74C\uC758 \uBA54\uC544\uB9AC', icon:'\xBB', branch:1, row:2, cost:300,prices:[300, 1000, 3500], time:4, max:3, desc:'\uC804\uC1A1 1\uAC74\uC774 2 / 4 / 8\uAC74\uC73C\uB85C \uC99D\uD3ED. \uC2E4\uC801\xB7\uBCF4\uC0C1 \uBAA8\uB450 \uC801\uC6A9.', req:['safe','retry']},\r
  {id:'speed', name:'\uAD11\uC18D \uD68C\uC120', icon:'\u03DF', branch:2, row:0, cost:10,prices:[10, 18, 24, 36], time:0, max:4, desc:'\uC804\uC1A1 \uB300\uAE30 3.2\uCD08 \u2192 1.9 / 0.9 / 0.35 / 0.1\uCD08.', req:[]},\r
  {id:'safe', name:'\uCC9C\uC0AC\uC758 \uBC29\uD654\uBCBD', icon:'\u265C', branch:2, row:1, cost:18,prices:[18, 32, 60], time:0, max:3, desc:'\uC131\uACF5\uB960 78% \u2192 88 / 96 / 100%. \uCCAB 3\uD68C\uB294 \uAE30\uBCF8 \uC131\uACF5.', req:['speed']},\r
  {id:'retry', name:'\uB05D\uAE4C\uC9C0 \uAD6C\uC6D0', icon:'\u27F3', branch:2, row:1, side:1, cost:40,prices:[40], time:2, max:1, desc:'\uC2E4\uD328 \uAC74 \uC790\uB3D9 \uC7AC\uC2DC\uB3C4. \uCD94\uAC00 \uB300\uAE30 0.8\uCD08 \uD6C4 \uBAA8\uB450 \uC131\uACF5.', req:['speed']},\r
  {id:'combo', name:'\uC131\uC2E4\uC758 \uBC30\uB2F9', icon:'\u2605', branch:2, row:2, cost:700,prices:[700, 2200, 6500], time:4, max:3, desc:'\uC5F0\uC18D \uC131\uACF5 5\uD68C\uB9C8\uB2E4 \uBCF4\uC0C1 \uBC30\uC728 \uC99D\uAC00. \uCD5C\uB300 \xD72 / \xD73 / \xD74.', req:['echo']},\r
  {id:'auto', name:'\uB300\uB9AC \uCC9C\uC0AC', icon:'\u2667', branch:3, row:1, cost:35,prices:[35, 100, 260], time:3, max:3, desc:'\uC804\uC6A9 \uBA85\uB2E8\uC5D0\uC11C 5 / 2.5 / 1\uCD08\uB9C8\uB2E4 \uC790\uB3D9 \uBC1C\uC1A1. \uB0B4 \uC8FC\uC18C\uB85D\uC744 \uC18C\uBAA8\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.', req:[]},\r
  {id:'rapture', name:'\uC804\uB3C4 \uB300\uAC01\uC131', icon:'\u2726', branch:3, row:2, cost:2200,prices:[2200], time:8, max:1, desc:'\uC790\uB3D9 \uBC1C\uC1A1\uC5D0\uB3C4 \uB2E4\uC911 \uC804\uB3C4\xB7\uBA54\uC544\uB9AC \uC801\uC6A9. \uAE34 \uC218\uB828 \uB3D9\uC548 \uBAA8\uB4E0 \uC5C5\uBB34 \uC815\uC9C0.', req:['auto']}\r
 ];\r
 const BRANCHES=['\uC785\uB825','\uC804\uC1A1','\uC8FC\uC18C\uB85D \xB7 \uD0D0\uC0C9','\uC790\uB3D9\uD654'];\r
 const SKILL_GROUPS=[['copy','split','template','addresscopy','transfer','batch','ledger','next'],['speed','safe','retry','echo','combo'],['expand','seek','autoseek'],['auto','rapture']];\r
 SKILL_GROUPS.forEach((ids,branch)=>ids.forEach(id=>{SKILLS.find(k=>k.id===id).branch=branch;}));\r
 const $ = id => document.getElementById(id);\r
 let fxQueue=[], payout=null, lastFX=0;\r
 let s, timer, last, root, sound=false, reduced=matchMedia('(prefers-reduced-motion: reduce)').matches, audio, particles=[], frame=0;\r
 const fmt=n=>Math.floor(n).toLocaleString('ko-KR');\r
 function gameRandom(){s.rngState=(Math.imul(s.rngState,1664525)+1013904223)>>>0;return s.rngState/4294967296;}\r
 const level=id=>s.skills[id]||0;\r
 const mastered=id=>level(id)>=SKILLS.find(k=>k.id===id).max;\r
 const excluded=k=>(k.id==='batch'&&level('transfer'))||(k.id==='transfer'&&level('batch'));\r
 const eligible=k=>!excluded(k)&&k.req.every(mastered)&&(!k.anyReq||k.anyReq.some(mastered));\r
 const cost=k=>k.prices[level(k.id)];\r
 const capacity=()=>level('next')?50:[1,3,8,20,50][level('batch')];\r
 const delay=()=>[3.2,1.9,.9,.35,.1][level('speed')];\r
 const success=()=>[.78,.88,.96,1][level('safe')];\r
 const echo=()=>2**level('echo');\r
 const RECIPIENTS = [['\uB2E8\uAD70', 'dangun'], ['\uC774\uC21C\uC2E0', 'sunshin.lee'], ['\uC138\uC885\uB300\uC655', 'sejong'], ['\uD5C8\uB09C\uC124\uD5CC', 'nanseolheon'], ['\uC7A5\uC601\uC2E4', 'yeongsil.jang'], ['\uC2E0\uC0AC\uC784\uB2F9', 'saimdang'], ['\uC815\uC57D\uC6A9', 'yakyong.jeong'], ['\uAE40\uD64D\uB3C4', 'hongdo.kim'], ['\uACF5\uC790', 'kongzi'], ['\uB178\uC790', 'laozi'], ['\uC7A5\uC790', 'zhuangzi'], ['\uC774\uBC31', 'li.bai'], ['\uB450\uBCF4', 'du.fu'], ['\uC655\uD76C\uC9C0', 'wang.xizhi'], ['\uC190\uC624\uACF5', 'sun.wukong'], ['\uC800\uD314\uACC4', 'zhu.bajie'], ['\uD64D\uAE38\uB3D9', 'gildong.hong'], ['\uC2EC\uCCAD', 'sim.cheong'], ['\uD765\uBD80', 'heungbu'], ['\uCD98\uD5A5', 'chunhyang'], ['\uAE38\uAC00\uBA54\uC2DC', 'gilgamesh'], ['\uC774\uC2DC\uC2A4', 'isis'], ['\uC544\uB204\uBE44\uC2A4', 'anubis'], ['\uC624\uB514\uC138\uC6B0\uC2A4', 'odysseus'], ['\uD398\uB12C\uB85C\uD398', 'penelope'], ['\uC544\uD14C\uB098', 'athena'], ['\uC544\uD0AC\uB808\uC6B0\uC2A4', 'achilles'], ['\uC170\uC5D0\uB77C\uC790\uB4DC', 'scheherazade'], ['\uC54C\uB77C\uB518', 'aladdin'], ['\uC2E0\uB4DC\uBC14\uB4DC', 'sinbad'], ['\uC544\uC11C\uC655', 'king.arthur'], ['\uBA40\uB9B0', 'merlin'], ['\uB85C\uBE48 \uD6C4\uB4DC', 'robin.hood'], ['\uBB34\uB77C\uC0AC\uD0A4 \uC2DC\uD0A4\uBD80', 'murasaki'], ['\uC624\uB178\uB178 \uACE0\uB9C8\uCE58', 'komachi'], ['\uAC00\uAD6C\uC57C \uACF5\uC8FC', 'kaguya'], ['\uBAA8\uBAA8\uD0C0\uB85C', 'momotaro'], ['\uB77C\uB9C8', 'rama'], ['\uC2DC\uD0C0', 'sita'], ['\uD558\uB204\uB9CC', 'hanuman'], ['\uC544\uB09C\uC2DC', 'anansi'], ['\uC21C\uB514\uC544\uD0C0', 'sundiata'], ['\uB9CC\uC0AC \uBB34\uC0AC', 'mansa.musa'], ['\uD074\uB808\uC624\uD30C\uD2B8\uB77C', 'cleopatra'], ['\uC18C\uD06C\uB77C\uD14C\uC2A4', 'socrates'], ['\uD788\uD30C\uD2F0\uC544', 'hypatia'], ['\uC774\uBE10 \uBC14\uD22C\uD0C0', 'ibn.battuta'], ['\uB8E8\uBBF8', 'rumi'], ['\uC18C\uB974 \uD6C4\uC544\uB098', 'sor.juana'], ['\uD30C\uCC28\uCFE0\uD2F0', 'pachacuti']];\r
 const recipient=i=>RECIPIENTS[(i-1)%RECIPIENTS.length];\r
 const longAddress=i=>\`\${recipient(i)[1]}\${i>RECIPIENTS.length?'.'+Math.ceil(i/RECIPIENTS.length):''}@\${i%7===0?'glory-post.example':i%5===0?'mail.glory.example':'glory.example'}\`;\r
 const address=i=>longAddress(i);\r
 const storageLimit=()=>[10,20,40,80][level('ledger')];\r
 const seekTime=()=>[1,.6,.3,.1][level('seek')];\r
 const searchPlan=()=>{\r
  const count=storageLimit()-s.book.length;\r
  const setup=[2,1.8,1.5,1.2][level('seek')],urgent=s.book.length===0?4:s.book.length/storageLimit()<=.1?2:s.book.length/storageLimit()<=.2?1:0;\r
  return {count,setup,urgent,total:count?setup+urgent+count*.5*seekTime():0};\r
 };\r
 const editSessions=new Map();\r
 function flushEdit(id){const entry=editSessions.get(id);if(entry){qa('field_edit',{field:id,seconds:+(s.elapsed-entry.start).toFixed(3),inputs:entry.inputs,pastes:entry.pastes});editSessions.delete(id);}}\r
 const BODY='\uAD50\uC8FC\uB2D8\uC758 \uC601\uAD11\uD68C\uB85C \uC624\uC138\uC694.';\r
 function qa(type,data={}){window.HeavenQA?.event(type,data);}\r
 function qaState(){return {elapsed:Number(s.elapsed.toFixed(3)),points:s.points,earned:s.earned,total:s.total,skills:{...s.skills},roster:s.book.length,capacity:capacity(),storage:storageLimit(),selected:s.selected.length,jobs:s.jobs.length,training:s.training?.id||null,searching:!!s.searching,feverLeft:s.feverLeft,combo:s.combo,started:s.started,finished:s.finished,paused:s.tutorialPaused||!!window.HeavenQA?.paused,bonusLeft:s.bonusLeft,bonusMultiplier:s.bonusLeft?s.bonusMult:1,view:s.tab,affordable:SKILLS.filter(k=>level(k.id)<k.max&&eligible(k)&&s.points>=cost(k)).map(k=>k.id)};}\r
 function start(name,options={}){\r
  if(window.HeavenNet?.active&&!options.remote){window.HeavenNet.join(name);return;}\r
  if(root) return;\r
  sound=true;\r
  s={name,rngSeed:options.seed??crypto.getRandomValues(new Uint32Array(1))[0],rngState:0,deliveries:0,angelCursor:-1,angelResults:{},bonusClock:0,bonusOffer:0,bonusLeft:0,bonusMult:1,bonusRound:0,bonusMotion:null,rushBeat:-1,jobSerial:0,settledJobs:new Set(),points:0,total:0,earned:0,elapsed:0,duration:300,skills:{},selected:[],cursor:11,book:Array.from({length:10},(_,i)=>i+1),searching:null,seekClock:0,tab:null,windows:{list:false,mail:false},jobs:[],training:null,autoClock:0,combo:0,fever:0,feverLeft:0,attempts:0,finished:false,started:false,active:true,tutorialSeen:false,tutorialPaused:false};\r
  s.rngState=s.rngSeed;\r
  window.HeavenQA?.start(qaState,{version:'selection-dvd-qa-10',skills:SKILLS,requireMaxPrerequisites:true,exclusivePairs:[['transfer','batch']],costGrowth:null,priceMode:'per-rank',seed:s.rngSeed,bonusEvery:12,bonusMultiplier:2,baseReward:10,searchSetup:[2,1.8,1.5,1.2],searchPerPerson:.5,independentAngels:true,bonusInterval:35,bonusOfferSeconds:6,bonusDuration:8,bonusMultipliers:[2,2,3],emergencyByRemainingRatio:{empty:4,tenPercent:2,twentyPercent:1}});\r
  document.body.classList.add('mail-mode');\r
  root=document.createElement('main');root.id='mail-game';\r
  root.innerHTML=\`<div id="mg-deliveries" aria-hidden="true"></div><canvas id="mail-fx" popover="manual" aria-hidden="true"></canvas>\r
   <aside class="mg-profile"><div class="profile-heading">GLORY MEMBERS CLUB</div><div class="profile-photo"><img src="Resources/HeavenComponents/icons/dove.png" alt="\uBE44\uB458\uAE30 \uC0AC\uC6D0 \uD504\uB85C\uD544"><span>AUTHORIZED SOUL</span></div><h2 id="mg-worker"></h2><div class="profile-rank">BASIC \uD68C\uC6D0 <small>\uC0AC\uC6D0\uBC88\uD638 0001</small></div><p class="profile-motto">\uC624\uB298\uB3C4 \uC131\uC2E4\uD558\uAC8C,<br>\uC740\uCD1D\uC740 \uCC28\uACE1\uCC28\uACE1.</p><section class="profile-meters" aria-label="\uC0AC\uC6D0 \uB2A5\uB825\uCE58">\r
<div class="profile-meter" id="mg-wallet"><img src="Resources/HeavenComponents/icons/coins.png" alt=""><span><small>\uC0AC\uC6A9 \uAC00\uB2A5\uD55C \uC740\uCD1D</small><strong id="mg-points">0</strong><em id="mg-income"></em></span></div><div class="profile-meter" id="mg-record"><img src="Resources/HeavenComponents/icons/trophy.png" alt=""><span><small>\uB204\uC801 \uC804\uB3C4 \uC2E4\uC801</small><strong id="mg-total">0</strong><em id="mg-earned"></em></span></div><div class="profile-meter" id="mg-strength"><img src="Resources/HeavenComponents/icons/winged-mail.png" alt=""><span><small>\uC804\uB3C4\uB825</small><strong id="mg-power">0</strong><em id="mg-capacity-note"></em></span></div><div class="profile-meter" id="mg-speed-card"><img src="Resources/HeavenComponents/icons/lightning.png" alt=""><span><small>\uC804\uC1A1 \uC18D\uB3C4</small><strong id="mg-speed">0</strong><em id="mg-speed-note"></em></span></div><div class="profile-meter" id="mg-safe-card"><img src="Resources/HeavenComponents/icons/shield.png" alt=""><span><small>\uC131\uACF5\uB960</small><strong id="mg-safety">0</strong><em id="mg-auto-note"></em></span></div><div class="profile-meter" id="mg-clock"><img src="Resources/HeavenComponents/icons/hourglass.png" alt=""><span><small>\uC911\uAC04 \uD3C9\uAC00\uAE4C\uC9C0</small><strong id="mg-time">0</strong><em id="mg-clock-note"></em></span></div>\r
   </section><div class="profile-stamp">WORK / PRAY / REPEAT</div></aside>\r
   <section class="mg-fever" aria-label="\uC740\uCD1D 3\uBC30 \uBCF4\uB108\uC2A4 \uCDA9\uC804"><img class="fever-emblem" src="Resources/HeavenComponents/icons/globe-cross.png" alt=""><span class="fever-slogan"><small>YOUR WORK WILL BE REWARDED!</small><b>\uC740\uCD1D <em>\xD73</em> \uCDA9\uC804\uC18C</b></span><span class="fever-info"><strong id="mg-fever-label"></strong><small>\uC804\uC1A1 \uC131\uACF5\uC73C\uB85C \uCDA9\uC804 \xB7 100% \u2192 12\uCD08\uAC04 \uD68D\uB4DD \uC740\uCD1D 3\uBC30</small></span><div class="fever-meter" role="progressbar" aria-label="\uC740\uCD1D \uBCF4\uB108\uC2A4 \uCDA9\uC804" aria-valuemin="0" aria-valuemax="100"><i id="mg-fever-fill"></i></div><span class="fever-seal">GRACE<br><b>BOOST!</b></span></section>\r
   <div class="mg-layout"><section class="mg-work"><div class="mg-window-title">\u2709 GLORY MAIL 98 </div>\r
    <nav class="mg-tabs mg-desktop-icons" aria-label="\uD589\uC815\uC2E4 \uD504\uB85C\uADF8\uB7A8"><button id="mg-list-tab"><img src="Resources/HeavenComponents/office-icons/address-book.png" alt=""><span>\uC774\uBA54\uC77C \uBAA9\uB85D</span><small>ADDRESS BOOK</small></button><button id="mg-mail-tab"><img src="Resources/HeavenComponents/icons/mailbox.png" alt=""><span>\uBA54\uC77C\uD568</span><small>GLORY MAIL</small></button></nav>\r
    <div id="mg-panes"><div id="mg-desktop-empty"><div class="office-start-arrow" aria-hidden="true"><svg viewBox="0 0 240 180"><path d="M 222 148 L 76 40 L 125 19 L 12 8 L 24 119 L 57 68 L 200 175 Z"/></svg><span>\uC5EC\uAE30\uBD80\uD130!<br>\uC774\uBA54\uC77C \uBAA9\uB85D</span></div><div class="office-ad"><span class="office-ad-new">\uC804\uB3C4<br>\uAE09\uAD6C!</span><img src="Resources/HeavenComponents/icons/computer.png" alt=""><strong>GLORY<span>MAIL.net</span></strong><em>\uD55C \uD1B5 \uB354! \uD55C \uC601\uD63C \uB354!</em><small>\uCC9C\uAD6D \uC9C1\uC601 \xB7 \uC601\uD63C \uBAA8\uC9D1 \xB7 \uC5F0\uC911\uBB34\uD734</small><b>\u2460 \uC774\uBA54\uC77C \uBAA9\uB85D\uBD80\uD130 \uC5F4\uC5B4\uBCF4\uC138\uC694 \u2196</b><i>\uC131\uC2E4\uD55C \uB2F9\uC2E0\uC5D0\uAC8C \uB354 \uB9CE\uC740 \uC5C5\uBB34\uB97C \uB4DC\uB9BD\uB2C8\uB2E4.</i></div></div>\r
     <section id="mg-list-pane" aria-label="\uC774\uBA54\uC77C \uBAA9\uB85D \uCC3D"><div class="mg-app-title"><b>\uBBF8\uC804\uB3C4 \uC601\uD63C \uBA85\uB2E8</b><button data-close="list" aria-label="\uC774\uBA54\uC77C \uBAA9\uB85D \uCC3D \uB2EB\uAE30">\xD7</button></div><div class="mg-roster-toolbar"><strong id="mg-roster-count"></strong><button id="mg-seek">\u2315 \uC783\uC740 \uC591 \uCC3E\uAE30</button><small id="mg-roster-hint"></small></div><div class="mg-pane-head"></div><p id="mg-address-guide" class="mg-muted">\uC8FC\uC18C\uB97C \uC9C1\uC811 \uC785\uB825\uD558\uAC70\uB098 Ctrl+C\uB85C \uBCF5\uC0AC\uD55C \uB4A4 \uBA54\uC77C\uD568\uC5D0\uC11C Ctrl+V\uB85C \uBD99\uC5EC\uB123\uC73C\uC138\uC694.</p><div id="mg-list"></div><div class="mg-script"><small>\uBA54\uC77C \uBCF8\uBB38\uC5D0 \uC544\uB798 \uBB38\uAD6C\uB97C \uADF8\uB300\uB85C \uC785\uB825\uD558\uC138\uC694 \xB7 Ctrl+C\uB85C \uBCF5\uC0AC \uAC00\uB2A5</small><div class="mg-script-line"><p>\${BODY}</p><button id="mg-copy-body" hidden>\uBCF8\uBB38 \uBCF5\uC0AC</button></div></div><button id="mg-to-compose" class="mg-primary" hidden>\uBA54\uC77C\uD568\uC73C\uB85C \u2192</button></section>\r
     <section id="mg-mail-pane" aria-label="\uBA54\uC77C\uD568 \uCC3D" hidden><div class="mg-app-title"><b>\uC0C8\uB85C\uC6B4 \uAD6C\uC6D0\uC758 \uBA54\uC2DC\uC9C0</b><button data-close="mail" aria-label="\uBA54\uC77C\uD568 \uCC3D \uB2EB\uAE30">\xD7</button></div><label for="mg-address">\uBC1B\uB294 \uC0AC\uB78C </label><textarea id="mg-address" rows="2" spellcheck="false" placeholder="\uBA85\uB2E8\uC758 \uC774\uBA54\uC77C \uC8FC\uC18C\uB97C \uC785\uB825\uD558\uC138\uC694"></textarea><label for="mg-body">\uB9D0\uC500</label><textarea id="mg-body" rows="4" placeholder="\uBA85\uB2E8\uC5D0 \uC801\uD78C \uC804\uB3C4 \uBB38\uAD6C\uB97C \uC785\uB825\uD558\uC138\uC694"></textarea><div class="mg-send-meta"><span id="mg-send-info"></span><span id="mg-queue-info"></span></div><div id="mg-delivery-summary" role="status" aria-live="polite" hidden></div><button id="mg-send" class="mg-send">\u2709 \uAD6C\uC6D0\uC758 \uBA54\uC77C \uC804\uC1A1</button><div class="mg-progress"><i id="mg-send-progress"></i></div></section>\r
    </div><div id="mg-bonus-clock" hidden></div><div id="mg-angel-dock" aria-label="\uB300\uB9AC \uCC9C\uC0AC \uC804\uC6A9 \uBC1C\uC1A1\uC2E4"></div><p id="mg-message" role="status"></p></section>\r
    <aside class="mg-side"><div class="mg-window-title">\u2726 \uB2F9\uC2E0\uC758 \uC131\uC7A5 \uACBD\uB85C</div><div class="grace-ad"><div class="grace-ad-top">\uCC9C\uAD6D \uACF5\uC778 <b>NEW!!</b></div><div class="grace-orbit"><img src="Resources/HeavenComponents/icons/angel-wings.png" alt=""><span>LABOR<br>FREE?</span></div><h2>\uC77C\uC740 \uB204\uAC00 \uD558\uACE0<br><em>\uC740\uCD1D\uC740 \uB204\uAC00 \uBC1B\uB098!</em></h2><div class="grace-sticker">\uB2F9\uC2E0\uC758 \uB178\uB3D9\uC744<br><strong>UPGRADE</strong></div><p>\uD3B8\uC758 / \uBB3C\uB7C9 / \uC2E0\uB8B0 / \uC790\uB3D9\uD654<br>\uCD95\uBCF5\uC744 \uACE8\uB77C \uC5C5\uBB34\uC758 \uC6B4\uBA85\uC744 \uBC14\uAFB8\uC138\uC694.</p><button id="mg-tree-open2" class="mg-primary"><div class="skill-callout"><b>\uC740\uCD1D\uC758 \uC2A4\uD0AC \uD2B8\uB9AC</b><span>CLICK HERE! \u2197</span></div></button><small class="grace-fine">\u203B \uAE30\uC801\uC5D0\uB3C4 \uC120\uD589 \uC870\uAC74\uC774 \uC788\uC2B5\uB2C8\uB2E4.</small></div><div id="mg-build"></div><div class="mg-live"><small>\uCC9C\uAD6D \uC6B0\uD3B8\uAD6D \xB7 \uC2E4\uC2DC\uAC04 \uCC98\uB9AC</small><div id="mg-log">\uC544\uC9C1 \uBC1C\uC1A1\uB41C \uBA54\uC77C\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.</div></div></aside></div>\r
   <footer class="mg-footer"><div class="mg-tools"><button id="mg-bgm">\u266B \uBC30\uACBD\uC74C\uC545 \uC7AC\uC0DD</button></div><div><b>\u271F JESUS SAVES</b> <b>MAIL 98</b> <b>BEST VIEWED IN HEAVEN</b> <b>NO REAL EMAIL</b></div><p>\uBBFF\uC74C\uC740 \uB9C8\uC74C\uC18D\uC5D0. \uC2E4\uC801\uC740 \uC22B\uC790\uB85C. / MECHANIC PLAYTEST \xB7 1\uC778 \uD14C\uC2A4\uD2B8</p></footer>\r
   <div id="mg-skill-shade" hidden></div><dialog id="mg-first-skill" aria-labelledby="mg-first-skill-title"><div class="blessing-wire">\u2605 HEAVEN SPECIAL REPORT \u2605 <span>\uC5C5\uBB34 \uC77C\uC2DC \uC815\uC9C0</span></div><div class="blessing-chaos"><span class="blessing-new">\uAE34\uAE09!<br>NEW</span><img class="blessing-wings" src="Resources/HeavenComponents/icons/angel-wings.png" alt=""><small class="blessing-transmission">DIRECT FROM HEAVEN / \uC218\uC2E0 \uC644\uB8CC</small><h2 id="mg-first-skill-title">\uCCAB \uBC88\uC9F8 <em>\uCD95\uBCF5!!</em></h2><div class="blessing-reward"><img src="Resources/HeavenComponents/icons/coins.png" alt=""><span>\uB2F9\uC2E0\uC758 \uC131\uC2E4\uD568\uC774<br><b>\uAD6C\uB9E4\uB825\uC73C\uB85C \uB3CC\uC544\uC654\uB2E4!</b></span></div><div class="blessing-stickers" aria-hidden="true"><b>\uB178\uB3D9\uC740 \uACC4\uC18D\uB41C\uB2E4</b><i>SKILL<br>AVAILABLE</i><strong>\uC740\uCD1D \uC0AC\uC6A9\uCC98<br>\uB4DC\uB514\uC5B4 OPEN!</strong></div><div class="blessing-instruction"><span>01</span><p><b>\uC774 \uC548\uB0B4\uB97C \uB2EB\uC73C\uC138\uC694.</b><br>\uBC1D\uAC8C \uD45C\uC2DC\uB41C \uC624\uB978\uCABD <strong>\u2018\uC740\uCD1D\uC758 \uC2A4\uD0AC \uD2B8\uB9AC\u2019</strong>\uB97C \uB204\uB974\uACE0,<br>\uAD6C\uB9E4 \uAC00\uB2A5\uD55C \uC2A4\uD0AC\uC744 \uACE8\uB77C <strong>\u2018\uC2B5\uB4DD\uD558\uAE30\u2019</strong>\uB97C \uB204\uB974\uC138\uC694.</p></div><p class="blessing-clock">\uC2DC\uAC04\uB3C4 \uBA48\uCDC4\uC2B5\uB2C8\uB2E4. <b>\uCCAB \uC2A4\uD0AC\uC744 \uBC30\uC6B0\uBA74 \uC5C5\uBB34\uAC00 \uC7AC\uAC1C\uB429\uB2C8\uB2E4.</b></p><button id="mg-first-skill-ok">\uCD95\uBCF5 \uBC1B\uC73C\uB7EC \uAC00\uAE30 <em>CLICK!! \u2197</em><small>\uC548\uB0B4 \uB2EB\uAE30</small></button><div class="blessing-fine">\uBCF8 \uCD95\uBCF5\uC740 \uD604\uAE08\uC73C\uB85C \uD658\uAE09\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. / GLORY BENEFITS DEPT.</div></div></dialog>\r
   <dialog id="mg-search" aria-labelledby="mg-search-title"><small>LOST SHEEP SEARCH / \uC678\uADFC \uC911</small><h2 id="mg-search-title">\uC783\uC740 \uC591\uC744 \uCC3E\uACE0 \uC788\uC2B5\uB2C8\uB2E4</h2><img src="Resources/HeavenComponents/icons/globe-cross.png" alt=""><strong id="mg-search-count"></strong><div class="mg-progress"><i id="mg-search-progress"></i></div><p>\uC678\uADFC\uB9C8\uB2E4 \uC900\uBE44 \uC2DC\uAC04\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.<br>\uBA85\uB2E8\uC774 20% / 10% / 0\uBA85 \uB0A8\uC73C\uBA74 \uAE34\uAE09 \uC7AC\uBAA8\uC9D1 1 / 2 / 4\uCD08\uAC00 \uCD94\uAC00\uB429\uB2C8\uB2E4.</p></dialog>\r
   <dialog id="mg-tree"><div class="mg-dialog-head"><div><small>THE BOOK OF BLESSINGS</small><h2>\uC740\uCD1D\uC758 \uC2A4\uD0AC \uD2B8\uB9AC</h2></div><div><b id="mg-tree-points"></b><button id="mg-tree-close">\u2190 \uC804\uC0B0\uC2E4</button></div></div><p class="mg-tree-note">\uAC19\uC740 \uC904\uC740 \uAC19\uC740 \uAE30\uB2A5\uC785\uB2C8\uB2E4. \u2018\uD544\uC694\u2019\uC5D0 \uC801\uD78C \uC2A4\uD0AC\uC744 \uBAA8\uB450 \uBC30\uC6B0\uC138\uC694. \uB178\uB780\uC0C9: \uAD6C\uB9E4 \uAC00\uB2A5 \xB7 \uCD08\uB85D\uC0C9: \uC2B5\uB4DD \xB7 \uB354\uBE14\uD074\uB9AD: \uC2B5\uB4DD / \uC218\uB828</p><div class="mg-tree-scroll"><div id="mg-tree-map"></div></div><section id="mg-skill-detail"></section></dialog>\r
   <dialog id="mg-training"><div class="mg-training-rays"></div><div class="mg-training-orbit" aria-hidden="true">\u2709\u3000\u2726\u3000\u2709\u3000\u2726\u3000\u2709\u3000\u2726</div><p>\u2605 HEAVENLY KNOWLEDGE TRANSFER \u2605</p><div class="mg-training-symbol">\u271F</div><h2 id="mg-training-name"></h2><div class="mg-training-reels" aria-hidden="true"><span>\u271F</span><span>\u2709</span><span>\u2726</span></div><div id="mg-training-phase">\uCC9C\uAD6D \uD68C\uC120 \uC5F0\uACB0 \uC911</div><strong id="mg-training-count"></strong><div class="mg-progress"><i id="mg-training-progress"></i></div><p id="mg-training-loss"></p><button id="mg-training-cancel">\uC218\uB828 \uD3EC\uAE30 \xB7 \uC740\uCD1D 50% \uBC18\uD658</button></dialog>\r
   <dialog id="mg-intro" aria-labelledby="mg-welcome-title">\r
    <div class="welcome-chrome"><b>\u271F Welcome to HeavenOffice.net</b><span class="welcome-chrome-blank" aria-hidden="true"></span></div>\r
    <div class="welcome-menu">File\u3000Edit\u3000View\u3000Favorites\u3000Help</div>\r
    <div class="welcome-page">\r
     <div class="welcome-kicker">YOUR SOUL IS NOW CONNECTED <span>ONLINE!</span></div>\r
     <h2 id="mg-welcome-title"><em>Welcome to</em><strong>Heaven<span>Office</span><sup>98</sup></strong></h2>\r
     <p class="welcome-receipt">\uC11C\uC57D\uC774 \uC811\uC218\uB418\uC5C8\uC2B5\uB2C8\uB2E4. <b>\uB2F9\uC2E0\uC740 \uC774\uC81C BASIC \uC2E0\uB3C4\uC785\uB2C8\uB2E4.</b></p>\r
     <div class="welcome-mission"><b>\uB2F9\uC2E0\uC758 \uC784\uBB34\uB294 \uC774\uBA54\uC77C \uC804\uB3C4\uC785\uB2C8\uB2E4.</b><p>\uAD50\uC8FC\uB2D8\uC758 \uC601\uAD11\uD68C \uC2E0\uB3C4\uAC00 \uB41C \uB2F9\uC2E0\uC740 \uB354 \uB9CE\uC740 \uC0AC\uB78C\uC5D0\uAC8C \uC601\uAD11\uD68C\uB97C \uC54C\uB824\uC57C \uD569\uB2C8\uB2E4. \uC804\uC0B0\uC2E4\uC758 \uBBF8\uC804\uB3C4 \uC601\uD63C \uBA85\uB2E8\uC744 \uD655\uC778\uD558\uACE0, \uC774\uBA54\uC77C\uB85C <strong>\u201C\uAD50\uC8FC\uB2D8\uC758 \uC601\uAD11\uD68C\uB85C \uC624\uC138\uC694.\u201D</strong>\uB77C\uB294 \uB9D0\uC500\uC744 \uBCF4\uB0B4\uC138\uC694.</p><p>\uC804\uC1A1\uC5D0 \uC131\uACF5\uD558\uBA74 <strong>\uC804\uB3C4 \uC2E4\uC801\uACFC \uC740\uCD1D</strong>\uC774 \uC313\uC785\uB2C8\uB2E4. \uC740\uCD1D\uC73C\uB85C \uC2A4\uD0AC\uC744 \uBC30\uC6CC \uB354 \uBE60\uB974\uAC8C, \uB354 \uB9CE\uC740 \uC0AC\uB78C\uC5D0\uAC8C \uC804\uB3C4\uD558\uC138\uC694. <b>\uB2F9\uC2E0\uC774 \uD55C \uD1B5 \uB354 \uBCF4\uB0BC \uB54C\uB9C8\uB2E4 \uC6B0\uB9AC\uC758 \uD3B8\uC740 \uB298\uC5B4\uB098\uACE0, \uC601\uAD11\uD68C\uC758 \uC601\uD5A5\uB825\uC740 \uB354 \uCEE4\uC9D1\uB2C8\uB2E4. \uC601\uAD11\uD68C\uC758 \uC131\uC7A5\uC774 \uACE7 \uB2F9\uC2E0\uC758 \uCD95\uBCF5\uC785\uB2C8\uB2E4. \uC624\uB298\uC758 \uD5CC\uC2E0\uC740 \uBC18\uB4DC\uC2DC \uB354 \uD070 \uC601\uAD11\uC73C\uB85C \uB3CC\uC544\uC62C \uAC83\uC785\uB2C8\uB2E4!</b></p></div>\r
     <section class="welcome-programs" aria-label="\uC5C5\uBB34 \uC21C\uC11C">\r
      <div class="welcome-program-title">\u2709 Getting Started \u2014 \uCC9C\uAD6D \uC804\uC0B0\uC2E4 \uC774\uC6A9 \uC548\uB0B4</div>\r
      <ol>\r
       <li><img src="Resources/HeavenComponents/office-icons/address-book.png" alt=""><b>01. \uC774\uBA54\uC77C \uBAA9\uB85D</b><span>\u2018\uC783\uC740 \uC591 \uCC3E\uAE30\u2019\uB85C \uC218\uC2E0\uC778\uC744 \uBAA8\uC73C\uACE0,<br>\uC774\uBA54\uC77C \uC8FC\uC18C\uC640 \uC804\uB3C4 \uBB38\uAD6C\uB97C \uD655\uC778\uD558\uC138\uC694.</span></li>\r
       <li><img src="Resources/HeavenComponents/icons/mailbox.png" alt=""><b>02. \uBA54\uC77C\uD568</b><span>\uBC1B\uB294 \uC0AC\uB78C\uC758 \uC8FC\uC18C\uC640 \uBCF8\uBB38\uC744<br>\uC9C1\uC811 \uC785\uB825\uD558\uAC70\uB098 \uBD99\uC5EC\uB123\uACE0 \uC804\uC1A1\uD558\uC138\uC694.</span></li>\r
       <li><img src="Resources/HeavenComponents/icons/angel-wings.png" alt=""><b>03. \uC740\uCD1D \uD22C\uC790</b><span>\uC804\uC1A1 \uC131\uACF5\uC73C\uB85C \uBAA8\uC740 \uC740\uCD1D\uC744<br>\uC624\uB978\uCABD \uC2A4\uD0AC \uD2B8\uB9AC\uC5D0\uC11C \uC0AC\uC6A9\uD558\uC138\uC694.</span></li>\r
      </ol>\r
      <div class="welcome-status">For New Believers Only <span>\u2726 \uC811\uC218 \uC644\uB8CC / BASIC</span></div>\r
     </section>\r
     <div class="welcome-ads" aria-hidden="true"><div class="welcome-ad-work"><i>NEW!</i><b>Work is Worship.</b><small>\uC131\uC2E4\uD55C \uB2F9\uC2E0\uC5D0\uAC8C, \uB354 \uB9CE\uC740 \uC5C5\uBB34\uB97C!</small></div><div class="welcome-ad-grace"><strong>100%</strong><span>\uC740\uCD1D \uC801\uB9BD<br><b>GRACE INSIDE</b></span></div></div>\r
     <p class="welcome-roster-note">\uC8FC\uC18C\uB85D\uC5D0\uB294 \uCC98\uC74C 10\uBA85\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uBC1C\uC1A1\uD558\uBA74 \uBA85\uB2E8\uC5D0\uC11C \uBE60\uC9D1\uB2C8\uB2E4.<br>\u2018\uC783\uC740 \uC591 \uCC3E\uAE30\u2019\uB85C \uBE48\uC790\uB9AC\uB97C \uBCF4\uCDA9\uD558\uC138\uC694. \uD0D0\uC0C9 \uC911\uC5D0\uB294 \uBA54\uC77C \uC5C5\uBB34\uAC00 \uBA48\uCDA5\uB2C8\uB2E4.</p><div class="welcome-entry"><label for="mg-duration">\uC774\uBC88 \uADFC\uBB34 \uC2DC\uAC04</label><select id="mg-duration"><option value="300" selected>5\uBD84 \xB7 \uAE30\uBCF8</option><option value="480">8\uBD84 \xB7 \uAE34 \uD50C\uB808\uC774</option><option value="600">10\uBD84 \xB7 \uC5EC\uC720 \uC788\uB294 \uC218\uB828</option></select><button id="mg-begin" class="mg-primary">\uC5C5\uBB34 \uC2DC\uC791 <span>ENTER \u2192</span></button></div>\r
     <div class="welcome-bottom"><b>\u271F \uCC9C\uAD6D \uBA54\uC77C\uB9C1 \uD589\uC815\uC2E4</b><small>\uC2E4\uC81C \uC774\uBA54\uC77C\uC740 \uBCF4\uB0B4\uC9C0\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.</small><i>Best viewed with eternal devotion.</i></div>\r
    </div>\r
   </dialog>\r
   <dialog id="mg-result"><p class="mg-eyebrow">INTERIM PERFORMANCE REVIEW</p><h2>\uC911\uAC04 \uD3C9\uAC00</h2><div id="mg-result-body"></div><p>\uADFC\uBB34\uAC00 \uB05D\uB0AC\uC2B5\uB2C8\uB2E4. \uAD50\uC8FC\uC758 \uC2EC\uD310\uB300\uC5D0\uC11C \uB2E4\uC74C \uBC30\uCE58\uB97C \uACB0\uC815\uD569\uB2C8\uB2E4.</p><button id="mg-again" class="mg-primary">\uB2E4\uB978 \uBE4C\uB4DC\uB85C \uB2E4\uC2DC \uADFC\uBB34</button></dialog>\r
   <div id="mg-payout" popover="manual" aria-hidden="true"><small>HEAVEN BONUS SYSTEM</small><strong id="mg-payout-title"></strong><div class="mg-payout-count" id="mg-payout-count"></div><em id="mg-payout-note"></em></div><div id="mg-burst" aria-hidden="true"></div>\`;\r
  document.body.append(root);$('mg-worker').textContent=name+' \uC2E0\uB3C4';\r
  $('mg-list-tab').onclick=()=>tab('list');$('mg-mail-tab').onclick=()=>tab('mail');$('mg-to-compose').onclick=()=>{if(!level('transfer'))return;if(s.selected.length){$('mg-address').value=s.selected.map(address).join(', ');window.HeavenNet?.saveMail(true);}tab('mail');};\r
  root.querySelectorAll('[data-close]').forEach(el=>el.onclick=()=>{s.windows[el.dataset.close]=false;render();});\r
  root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||['mg-sound','mg-send','mg-learn','mg-training-cancel','mg-reset','mg-again'].includes(b.id))return;sfx(b.matches('[data-close],#mg-tree-close')?'close':b.matches('#mg-list-tab,#mg-mail-tab,#mg-to-compose,#mg-tree-open,#mg-tree-open2')?'open':'click');});\r
  root.addEventListener('change',e=>{if(e.target.matches('[data-recipient]'))sfx('select');});\r
  root.addEventListener('focusin',e=>{if(e.target.matches('#mg-address,#mg-body')){editSessions.set(e.target.id,{start:s.elapsed,inputs:0,pastes:0});qa('field_focus',{field:e.target.id});}});\r
  root.addEventListener('focusout',e=>{if(e.target.matches('#mg-address,#mg-body'))flushEdit(e.target.id);});\r
  root.addEventListener('input',e=>{if(e.target.id==='mg-address'&&level('template')&&e.target.value.trim()&&!$('mg-body').value)$('mg-body').value=BODY;if(e.target.matches('textarea'))sfx('type');if(e.target.matches('#mg-address,#mg-body')){if(!editSessions.has(e.target.id))editSessions.set(e.target.id,{start:s.elapsed,inputs:0,pastes:0});const entry=editSessions.get(e.target.id);entry.inputs++;if(e.inputType==='insertFromPaste')entry.pastes++;}});\r
  $('mg-send').onclick=send;\r
  $('mg-seek').onclick=startSearch;\r
  $('mg-search').addEventListener('cancel',e=>e.preventDefault());\r
  $('mg-copy-body').onclick=()=>copy(BODY);\r
  ['mg-tree-open2'].forEach(id=>$(id).onclick=()=>{renderTree();qa('tree_open');$('mg-tree').showModal();});\r
  const dismissFirstSkill=()=>{$('mg-first-skill').close();$('mg-tree-open2').focus();};\r
  $('mg-first-skill-ok').onclick=dismissFirstSkill;\r
  $('mg-first-skill').addEventListener('cancel',e=>{e.preventDefault();dismissFirstSkill();});\r
  $('mg-tree-close').onclick=()=>$('mg-tree').close();\r
  $('mg-tree').addEventListener('close',()=>qa('tree_close'));\r
  $('mg-begin').onclick=()=>{s.duration=Number($('mg-duration').value);s.started=true;sfx('startup');qa('work_start',{duration:s.duration});$('mg-intro').close();last=performance.now();};\r
  $('mg-again').onclick=restart;\r
  const updateBgm=()=>{$('mg-bgm').textContent=window.HeavenMusic?.playing()?'\u266B \uBC30\uACBD\uC74C\uC545 \uC815\uC9C0':'\u266B \uBC30\uACBD\uC74C\uC545 \uC7AC\uC0DD';};\r
  $('mg-bgm').onclick=()=>{window.HeavenMusic?.toggle();updateBgm();};updateBgm();\r
  $('mg-training-cancel').onclick=()=>{if(window.HeavenNet?.active){window.HeavenNet.command({type:'cancelTraining'});return;}const refund=Math.floor(s.training.paid/2);s.points+=refund;qa('training_cancel',{skill:s.training.id,refund});s.training=null;$('mg-training').close();message('\uC218\uB828 \uC911\uB2E8. \uC9C0\uBD88\uD55C \uC740\uCD1D\uC758 50%\uAC00 \uBC18\uD658\uB418\uC5C8\uC2B5\uB2C8\uB2E4.');render();renderTree();};\r
  $('mg-training').addEventListener('cancel',e=>e.preventDefault());$('mg-intro').addEventListener('cancel',e=>e.preventDefault());$('mg-result').addEventListener('cancel',e=>e.preventDefault());\r
  root.classList.toggle('reduced',reduced);renderList();render();$('mg-intro').showModal();last=performance.now();timer=setInterval(tick,50);frame=requestAnimationFrame(draw);\r
 }\r
 function restart(){if(window.HeavenNet?.active)return;if(s)s.finished=true;transmissionSound();fxQueue=[];payout=null;lastFX=0;clearInterval(timer);cancelAnimationFrame(frame);const name=s.name;root.remove();root=null;editSessions.clear();particles=[];start(name,{sound});}\r
 function message(t){\r
  const bar=$('mg-message');if(!bar)return;\r
  bar.textContent=t;bar.classList.remove('mg-message-notice');void bar.offsetWidth;bar.classList.add('mg-message-notice');\r
 }\r
\r
 function tab(t){if(t==='mail'&&level('template')&&$('mg-address').value.trim()&&!$('mg-body').value)$('mg-body').value=BODY;s.tab=t;qa('tab_open',{tab:t});if(!level('split'))s.windows={list:false,mail:false};s.windows[t]=true;render();}\r
 function syncSelectedAddress(){\r
  $('mg-address').value=s.selected.map(address).join(', ');window.HeavenNet?.saveMail(true);tab('mail');\r
  const field=$('mg-address');field.classList.remove('mg-address-flash');void field.offsetWidth;field.classList.add('mg-address-flash');sfx('select');\r
  qa('address_link',{count:s.selected.length});\r
 }\r
 function renderList(){\r
\r
  $('mg-list').innerHTML=s.book.map(i=>{return \`<div data-row="\${i}" class="mg-recipient \${level('transfer')||level('next')?'mg-linked-row':''} \${(level('batch')||level('transfer')||level('next'))&&s.selected.includes(i)?'selected':''}">\${capacity()>1?\`<label><input type="checkbox" name="mg-recipient" data-recipient="\${i}" \${s.selected.includes(i)?'checked':''}><span><b dir="auto">\${recipient(i)[0]}</b></span></label>\`:level('transfer')?\`<button class="mg-person-select" data-person="\${i}" aria-pressed="\${s.selected.includes(i)}" dir="auto">\${recipient(i)[0]}</button>\`:\`<b class="mg-recipient-name" dir="auto">\${recipient(i)[0]}</b>\`}<code class="mg-recipient-address">\${address(i)}</code>\${level('addresscopy')&&!level('transfer')&&!level('next')?\`<button data-copy="\${i}">\${capacity()>1&&s.selected.length?'\uC120\uD0DD\uD55C \uC8FC\uC18C \uBAA8\uB450 \uBCF5\uC0AC':'\uC774\uBA54\uC77C \uC8FC\uC18C \uBCF5\uC0AC'}</button>\`:''}</div>\`;}).join('')||'<p class="mg-empty-roster">\uBA85\uB2E8\uC774 \uBE44\uC5C8\uC2B5\uB2C8\uB2E4. \u2018\uC783\uC740 \uC591 \uCC3E\uAE30\u2019\uB85C \uC0C8 \uC8FC\uC18C\uB97C \uD655\uBCF4\uD558\uC138\uC694.</p>';\r
  if(level('transfer')||level('next'))$('mg-list').querySelectorAll('[data-row]').forEach(row=>row.onclick=e=>{\r
   if(e.target.closest('[data-copy]'))return;\r
   if(capacity()>1){if(e.target.closest('label,input'))return;row.querySelector('input').click();return;}\r
   s.selected=[Number(row.dataset.row)];syncSelectedAddress();renderList();render();\r
  });\r
  $('mg-list').querySelectorAll('[data-recipient]').forEach(el=>el.onchange=()=>{const id=Number(el.dataset.recipient);if(el.checked){if(capacity()===1)s.selected=[];if(s.selected.length>=capacity()){el.checked=false;message(\`\uD55C \uBC88\uC5D0 \${capacity()}\uBA85\uAE4C\uC9C0 \uC120\uD0DD\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.\`);return;}s.selected.push(id);}else s.selected=s.selected.filter(i=>i!==id);if(level('transfer')||level('next'))syncSelectedAddress();renderList();render();});\r
  $('mg-list').querySelectorAll('[data-copy]').forEach(el=>el.onclick=()=>copy(capacity()>1&&s.selected.length?s.selected.map(address).join(', '):address(Number(el.dataset.copy))));\r
 }\r
 async function copy(text){try{await navigator.clipboard.writeText(text);qa('copy',{kind:text===BODY?'body':'address',count:text===BODY?0:text.split(',').length});message('\uBCF5\uC0AC \uC644\uB8CC. \uBA54\uC77C \uCC3D\uC5D0 \uBD99\uC5EC\uB123\uC73C\uC138\uC694.',false);}catch{message('\uD074\uB9BD\uBCF4\uB4DC \uC811\uADFC\uC774 \uC81C\uD55C\uB418\uC5B4 \uC788\uC2B5\uB2C8\uB2E4. \uAE00\uC790\uB97C \uC120\uD0DD\uD574 Ctrl+C\uB85C \uBCF5\uC0AC\uD558\uC138\uC694.');}}\r
 function render(){\r
  const affordable=SKILLS.filter(k=>level(k.id)<k.max&&eligible(k)&&s.points>=cost(k));\r
  const skillReady=affordable.length>0&&!s.finished&&!s.training;\r
  const treeButton=$('mg-tree-open2');\r
  treeButton.classList.toggle('mg-skill-ready',skillReady);\r
  treeButton.querySelector('span').textContent=skillReady?\`\u2726 \${affordable.length}\uAC1C \uC2A4\uD0AC \uC2B5\uB4DD \uAC00\uB2A5! \u2197\`:'CLICK HERE! \u2197';\r
  treeButton.setAttribute('aria-label',skillReady?\`\uC740\uCD1D\uC758 \uC2A4\uD0AC \uD2B8\uB9AC \xB7 \${affordable.length}\uAC1C \uC2A4\uD0AC \uC2B5\uB4DD \uAC00\uB2A5\`:'\uC740\uCD1D\uC758 \uC2A4\uD0AC \uD2B8\uB9AC');\r
\r
  $('mg-roster-count').textContent=\`\uC8FC\uC18C\uB85D \${s.book.length} / \${storageLimit()}\uBA85\`;\r
  const vacancies=storageLimit()-s.book.length;\r
  $('mg-seek').disabled=!vacancies||!!s.searching||!!s.training||s.tutorialPaused||s.finished||s.jobs.some(j=>!j.auto);\r
  const plan=searchPlan();\r
  $('mg-seek').textContent=vacancies?\`\${plan.urgent?'\u2691 \uAE34\uAE09 \uC7AC\uBAA8\uC9D1':'\u2315 \uC783\uC740 \uC591 \uCC3E\uAE30'} \xB7 \${vacancies}\uBA85 / \${plan.total.toFixed(1)}\uCD08\`:'\uC8FC\uC18C\uB85D \uAC00\uB4DD \uCC38';\r
  $('mg-seek').title=\`\uC678\uADFC \uC900\uBE44 \${plan.setup}\uCD08 + 1\uBA85\uB2F9 \${(seekTime()*.65).toFixed(2)}\uCD08. \uC794\uC5EC 20% / 10% / \uC18C\uC9C4 \uC2DC \uAE34\uAE09 \uC7AC\uBAA8\uC9D1 1 / 2 / 4\uCD08 \uCD94\uAC00. \uC678\uADFC \uC911\uC5D0\uB3C4 \uC740\uCD1D 3\uBC30 \uC2DC\uAC04\uC740 \uD750\uB985\uB2C8\uB2E4.\`;\r
  $('mg-roster-hint').textContent=level('autoseek')?\`\uC21C\uD68C \uC804\uB3C4\uB2E8 \uAC00\uB3D9 \xB7 \${seekTime()}\uCD08\uB9C8\uB2E4 1\uBA85 \uC790\uB3D9 \uBCF4\uCDA9\`:'';\r
  $('mg-roster-hint').hidden=!level('autoseek');\r
  root.classList.toggle('expanded-office',!!level('expand'));renderAngels();\r
  $('mg-total').textContent=fmt(s.total);$('mg-points').textContent=fmt(s.points);$('mg-power').textContent=\`\${fmt(capacity()*echo())}\uBA85 / \uD68C\`;\r
  $('mg-capacity-note').textContent=\`\${capacity()}\uBA85 \uB3D9\uC2DC \xD7 \uBA54\uC544\uB9AC \${echo()}\uBC30\`;\r
  $('mg-speed').textContent=\`\${delay()}\uCD08\`;\r
  $('mg-speed-note').textContent=\`\uAE30\uBCF8 \uB300\uBE44 \xD7\${(3.2/delay()).toFixed(1)} \uC18D\uB3C4\`;\r
  $('mg-safety').textContent=\`\${Math.round(success()*100)}%\`;\r
  $('mg-auto-note').textContent=level('auto')?\`\uB300\uB9AC \uCC9C\uC0AC \${[0,5,2.5,1][level('auto')]}\uCD08\uB9C8\uB2E4 \uBC1C\uC1A1\`:'\uB300\uB9AC \uCC9C\uC0AC \uBBF8\uACE0\uC6A9';\r
  const rewardMultiplier=(1+Math.min(level('combo'),Math.floor(s.combo/5)*.25))*(s.feverLeft?3:1);\r
  $('mg-income').textContent=\`\uC804\uC6D0 \uC131\uACF5 \uC2DC +\${fmt(Math.round(capacity()*echo()*10*rewardMultiplier))} / \uD68C \xB7 \uBC30\uB2EC \uC131\uACF5 12\uD68C\uB9C8\uB2E4 \uC740\uCD1D \xD72\`;\r
  $('mg-earned').textContent=\`\uB204\uC801 \uD68D\uB4DD \${fmt(s.earned)} \uC740\uCD1D\`;\r
\r
  const sec=Math.max(0,Math.ceil(s.duration-s.elapsed));$('mg-time').textContent=\`\${String(Math.floor(sec/60)).padStart(2,'0')}:\${String(sec%60).padStart(2,'0')}\`;\r
  $('mg-panes').classList.toggle('split',!!level('split'));$('mg-list-pane').hidden=!s.windows.list;$('mg-mail-pane').hidden=!s.windows.mail; $('mg-desktop-empty').hidden=s.windows.list||s.windows.mail;\r
  $('mg-list-tab').classList.toggle('mg-start-here',!s.windows.list&&!s.windows.mail);$('mg-list-tab').classList.toggle('active',s.windows.list);$('mg-mail-tab').classList.toggle('active',s.windows.mail);\r
  $('mg-to-compose').hidden=true;\r
  $('mg-address-guide').textContent=level('transfer')||level('next')?'\uC218\uC2E0\uC778\uC744 \uC120\uD0DD\uD558\uBA74 \uBA54\uC77C\uD568\uC5D0 \uC8FC\uC18C\uAC00 \uBC14\uB85C \uC785\uB825\uB429\uB2C8\uB2E4.':level('batch')?'\uC218\uC2E0\uC778\uC744 \uCCB4\uD06C\uD558\uACE0 \uC120\uD0DD\uD55C \uC8FC\uC18C \uBAA8\uB450 \uBCF5\uC0AC\uB97C \uB204\uB978 \uB4A4 \uBA54\uC77C\uD568\uC5D0 \uBD99\uC5EC\uB123\uC73C\uC138\uC694.':'\uC8FC\uC18C\uB97C \uC9C1\uC811 \uC785\uB825\uD558\uAC70\uB098 \uBCF5\uC0AC\uD55C \uB4A4 \uBA54\uC77C\uD568\uC5D0 \uBD99\uC5EC\uB123\uC73C\uC138\uC694.';\r
  $('mg-copy-body').hidden=!level('copy')||!!level('template');root.querySelector('.mg-script').classList.toggle('body-automated',!!level('template'));\r
  $('mg-send-info').textContent=\`\${delay()}\uCD08 / \uC131\uACF5\uB960 \${Math.round(success()*100)}% / \${s.selected.length}\uBA85 \uC120\uD0DD\`;\r
  $('mg-send').disabled=!!window.HeavenNet?.busy||!s.book.length||!!s.searching||!!s.training||s.finished||s.jobs.some(j=>!j.auto);\r
  $('mg-send').textContent='\u2709 \uAD6C\uC6D0\uC758 \uBA54\uC77C \uC804\uC1A1';\r
  $('mg-queue-info').textContent=s.jobs.length?\`\${s.jobs.length}\uAC74 \uCC98\uB9AC \uC911\`:'';\r
  const job=s.jobs.find(j=>!j.auto);$('mg-send-progress').style.width=job?\`\${100*(1-job.left/job.duration)}%\`:'0%';\r
  $('mg-fever-fill').style.width=\`\${s.feverLeft?s.feverLeft/12*100:s.fever}%\`;\r
  $('mg-fever-label').textContent=s.feverLeft?\`\uC740\uCD1D 3\uBC30 \uC801\uC6A9 \uC911 \xB7 \${Math.ceil(s.feverLeft)}\uCD08 \uB0A8\uC74C\`:\`\uCDA9\uC804 \${Math.floor(s.fever)}% \xB7 \uC5F0\uC18D \uC131\uACF5 \${s.combo}\uD68C\`;\r
  root.classList.toggle('fever',s.feverLeft>0);\r
  const meter=root.querySelector('.fever-meter');\r
  meter.setAttribute('aria-valuenow',String(Math.round(s.feverLeft?s.feverLeft/12*100:s.fever)));\r
  meter.setAttribute('aria-label',s.feverLeft?'\uC740\uCD1D 3\uBC30 \uB0A8\uC740 \uC2DC\uAC04':'\uC740\uCD1D \uBCF4\uB108\uC2A4 \uCDA9\uC804');\r
  $('mg-build').innerHTML=SKILLS.filter(k=>level(k.id)).map(k=>\`<span>\${k.icon} \${k.name} <b>\${level(k.id)}</b></span>\`).join('')||'<p class="mg-muted">\uC544\uC9C1 \uBC1B\uC740 \uCD95\uBCF5\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.<br>\uCCAB \uC131\uACF5 1\uD68C\uBA74 \uCCAB \uC2A4\uD0AC\uC744 \uACE0\uB97C \uC218 \uC788\uC2B5\uB2C8\uB2E4.</p>';\r
  if($('mg-tree').open)updateTree();\r
 }\r
 function send(){
  if(level('template')&&$('mg-address').value.trim()&&!$('mg-body').value)$('mg-body').value=BODY;\r
  if(window.HeavenNet?.active){window.HeavenNet.command({type:"send",address:$("mg-address").value,body:$("mg-body").value});return;}\r
  flushEdit('mg-address');flushEdit('mg-body');\r
  if(!s.started||window.HeavenQA?.paused||s.tutorialPaused||s.searching||s.training||s.finished||s.jobs.some(j=>!j.auto))return;\r
  const entered=$('mg-address').value.split(/[,;\\n]+/).map(x=>x.trim().toLowerCase()).filter(Boolean);\r
  const available = s.book;\r
  const recipients = entered.map(email=>available.find(i=>address(i)===email));\r
  if(!entered.length||entered.length>capacity()||new Set(entered).size!==entered.length||new Set(recipients).size!==recipients.length||recipients.some(i=>i===undefined)){inputWarning('\uC774\uBA54\uC77C \uC8FC\uC18C\uB97C \uD655\uC778\uD558\uC138\uC694.',\`\uD604\uC7AC \uBA85\uB2E8\uC758 \uC8FC\uC18C\uB97C \${capacity()}\uBA85\uAE4C\uC9C0 \uC815\uD655\uD558\uAC8C \uC785\uB825\uD558\uC138\uC694. \uC5EC\uB7EC \uC8FC\uC18C\uB294 \uC27C\uD45C\uB85C \uAD6C\uBD84\uD558\uBA70, \uAC19\uC740 \uC8FC\uC18C\uB97C \uC911\uBCF5 \uC785\uB825\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.\`);return;}\r
  const expected=recipients.map(address);\r
  if($('mg-body').value.trim()!==BODY){inputWarning('\uBA54\uC77C \uBCF8\uBB38\uC774 \uC77C\uCE58\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.','\uC624\uB298\uC758 \uC804\uB3C4 \uBB38\uAD6C\uB97C \uBA54\uC77C \uBCF8\uBB38\uC5D0 \uADF8\uB300\uB85C \uC801\uC5B4\uC8FC\uC138\uC694. \uB744\uC5B4\uC4F0\uAE30\uC640 \uB9C8\uCE68\uD45C\uB3C4 \uD655\uC778\uD558\uC138\uC694.');return;}\r
  s.selected=recipients;\r
  sfx('send');\r
  const job={id:++s.jobSerial,recipients:[...recipients],count:expected.length,auto:false,duration:delay(),left:delay()};\r
  qa('send',{jobId:job.id,recipientIds:job.recipients,count:expected.length,automatic:false});\r
  root.querySelector('.mg-failure-toast')?.remove();$('mg-delivery-summary').hidden=false;$('mg-delivery-summary').textContent=\`\${expected.length}\uBA85\uC5D0\uAC8C \uBC1C\uC1A1 \uC911\u2026\`;\r
  s.jobs.push(job);message('\uCC9C\uAD6D \uC6B0\uD3B8\uAD6D\uACFC \uC5F0\uACB0 \uC911\u2026',false);\r
  s.book=s.book.filter(i=>!recipients.includes(i));\r
  s.selected=[];\r
  $('mg-address').value='';$('mg-body').value='';\r
  renderList();render();\r
 }\r
 function finishJob(j){\r
  if(j.settled||(j.id&&s.settledJobs.has(j.id)))return;\r
  j.settled=true;if(j.id)s.settledJobs.add(j.id);if(s.settledJobs.size>1024)s.settledJobs.delete(s.settledJobs.values().next().value);\r
  const beforePoints=s.points;\r
  s.attempts++;\r
  const passedIds=[],failedIds=[];\r
  for(let i=0;i<j.count;i++)(j.retry||s.attempts<=3||gameRandom()<success()?passedIds:failedIds).push(j.recipients?.[i]??null);\r
  const passed=passedIds.length,failed=failedIds.length;\r
  if(failed&&!passed&&!j.auto)showMailFailure(failed,0);\r
  else if(!j.auto)root.querySelector('.mg-failure-toast')?.remove();\r
  if(failed&&level('retry')){const retry={id:++s.jobSerial,recipients:failedIds,count:failed,auto:j.auto,retry:true,left:.8,duration:.8,parentId:j.id,angel:j.angel};s.jobs.push(retry);qa('retry_scheduled',{jobId:retry.id,parentId:j.id,recipientIds:failedIds,count:failed});}\r
  if(passed){\r
   s.combo++;const quantity=passed*(j.auto&&!level('rapture')?1:echo());\r
   const combo=1+Math.min(level('combo'),Math.floor(s.combo/5)*.25);const jackpot=++s.deliveries%12===0;const reward=Math.round(quantity*10*combo*(s.feverLeft?3:1)*(jackpot?2:1)*(s.bonusLeft?s.bonusMult:1));\r
   s.total+=quantity;s.points+=reward;s.earned+=reward;collectGrace(reward);delivery(quantity,reward);sfx('delivered');\r
   if(!s.feverLeft){s.fever=Math.min(100,s.fever+8+Math.min(8,passed));if(s.fever>=100){s.fever=0;s.feverLeft=12;sfx('fever');burst('GLORY FEVER \xD73');}}\r
   emit(Math.min(140,28+quantity*3),jackpot);rewardBlast(quantity,reward,j.auto);if(jackpot)tone(1046);\r
   const label=\`\${jackpot?'\u2605 \uD669\uAE08 \uBD09\uD22C! ':''}+\${fmt(quantity)} \uC804\uB3C4 / +\${fmt(reward)} \uC740\uCD1D\`;\r
   message(label+(failed?\` \xB7 \${failed}\uAC74 \uC2E4\uD328\${level('retry')?' (\uC790\uB3D9 \uC7AC\uC2DC\uB3C4)':''}\`:''),false);\r
   const log=document.createElement('div');log.textContent=label;if(!$('mg-log').children.length)$('mg-log').textContent='';$('mg-log').prepend(log);while($('mg-log').children.length>5)$('mg-log').lastChild.remove();\r
   if(quantity>=3||jackpot)celebrate(jackpot?'GOLDEN MAIL \xD72':'MAIL RUSH!!',quantity,\`+\${fmt(reward)} \uC740\uCD1D \xB7 \${s.combo} COMBO\`,jackpot);\r
  }else{s.combo=0;message(level('retry')?'\uC804\uC1A1 \uC2E4\uD328 \xB7 \uC790\uB3D9\uC73C\uB85C \uB2E4\uC2DC \uC5F0\uACB0\uD569\uB2C8\uB2E4.':'\uC804\uC1A1 \uC2E4\uD328. \uC8FC\uC18C\uB294 \uB2E4\uC74C \uBA85\uB2E8\uC73C\uB85C \uB118\uC5B4\uAC14\uC2B5\uB2C8\uB2E4. \uBC29\uD654\uBCBD\xB7\uC7AC\uC2DC\uB3C4 \uC2A4\uD0AC\uC744 \uACE0\uB824\uD558\uC138\uC694.',false);tone(150);}\r
  if(j.auto)s.angelResults[j.angel||1]=\`\uC131\uACF5 \${passed} / \uC2E4\uD328 \${failed} \xB7 +\${fmt(s.points-beforePoints)} \uC740\uCD1D\`;\r
  if(!j.auto){\r
   const retryPending=failed&&level('retry');\r
   const status=$('mg-delivery-summary');status.hidden=false;status.textContent=\`\${j.retry?'\uC7AC\uC2DC\uB3C4 \uC644\uB8CC \xB7 ':''}\uC131\uACF5 \${passed}\uBA85 / \uC2E4\uD328 \${failed}\uBA85 \xB7 \${retryPending?'\uC2E4\uD328\uD55C \uC218\uC2E0\uC778\uB9CC \uC7AC\uC2DC\uB3C4 \uC911':s.selected.length?\`\uC9C1\uC811 \uC120\uD0DD\uD55C \${s.selected.length}\uBA85 \uC900\uBE44\uB428\`:\`\uBA85\uB2E8 \${s.book.length}\uBA85 \uB0A8\uC74C\`}\`;\r
   renderList();\r
  }\r
  qa('delivery',{jobId:j.id,parentId:j.parentId,recipientIds:j.recipients,passedIds,failedIds,count:j.count,passed,failed,automatic:!!j.auto,retry:!!j.retry,reward:s.points-beforePoints});\r
 }\r
 let selectedSkill='copy',treeSignature='';\r
 function renderTree(){\r
  treeSignature='';\r
  const map=$('mg-tree-map');\r
  const layouts=[{copy:[75,60],split:[245,28],template:[245,92],addresscopy:[425,28],transfer:[585,28],batch:[585,92],ledger:[755,60],next:[925,60]},{speed:[75,60],safe:[245,28],retry:[245,92],echo:[650,60],combo:[925,60]},{expand:[150,60],seek:[500,60],autoseek:[850,60]},{auto:[250,60],rapture:[750,60]}];\r
  map.innerHTML=SKILL_GROUPS.map((ids,index)=>{\r
   const pos=layouts[index],half=index>=2,nodeHalf=half?130:55;\r
   const edges=ids.flatMap(id=>{const k=SKILLS.find(k=>k.id===id),[bx,by]=pos[id];return [...k.req,...(k.anyReq||[])].map(from=>{const [ax,ay]=pos[from],join=k.req.length>1?bx-nodeHalf-35:(ax+bx)/2;return \`<path class="\${k.anyReq?'skill-or-edge':''}" data-edge="\${id}" data-from="\${from}" d="M \${ax+nodeHalf} \${ay} H \${join} V \${by} H \${bx-nodeHalf}" marker-end="url(#skill-arrow-\${index})"/>\`;});}).join('');\r
   const joins=ids.filter(id=>SKILLS.find(k=>k.id===id).req.length>1).map(id=>{const [x,y]=pos[id];return \`<g class="skill-join"><circle cx="\${x-nodeHalf-35}" cy="\${y}" r="4"/></g>\`;}).join('');\r
   return \`<section class="skill-family"><h3>0\${index+1} / \${BRANCHES[index]}</h3><div class="skill-family-cards"><svg viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true"><defs><marker id="skill-arrow-\${index}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="arrow-tip" d="M0 0 L8 4 L0 8Z"/></marker></defs>\${edges}\${joins}</svg>\${ids.map(id=>{const k=SKILLS.find(k=>k.id===id),[x,y]=pos[id];return \`<button class="mg-node" data-skill="\${id}" style="left:\${x/10}%;top:\${y/1.2}%"><span>\${k.icon}</span><b>\${k.name}</b><small data-level="\${id}"></small></button>\`;}).join('')}</div></section>\`;\r
  }).join('');\r
  map.querySelectorAll('[data-skill]').forEach(el=>{el.onclick=()=>{selectedSkill=el.dataset.skill;updateTree();};el.ondblclick=()=>{selectedSkill=el.dataset.skill;learn(SKILLS.find(k=>k.id===selectedSkill));updateTree();};});updateTree();\r
 }\r
\r
 function updateTree(){\r
  const netBusy=!!window.HeavenNet?.busy;\r
  const signature=JSON.stringify([selectedSkill,s.points,s.skills,s.training,s.searching,s.jobs.some(j=>!j.auto),s.finished,netBusy]);if(signature===treeSignature)return;treeSignature=signature;\r
  $('mg-tree-points').textContent=\`\u2726 \${fmt(s.points)} \uC740\uCD1D\`;\r
  SKILLS.forEach(k=>{const el=$('mg-tree-map').querySelector(\`[data-skill="\${k.id}"]\`);if(!el)return;const unlocked=eligible(k);el.classList.toggle('owned',!!level(k.id));el.classList.toggle('completed',level(k.id)>=k.max);el.disabled=level(k.id)>=k.max;el.classList.toggle('available',unlocked&&s.points>=cost(k)&&level(k.id)<k.max);el.classList.toggle('locked',!unlocked);el.classList.toggle('chosen',selectedSkill===k.id);el.querySelector('small').textContent=\`\${level(k.id)} / \${k.max} \xB7 \${level(k.id)>=k.max?'\uC644\uB8CC':cost(k)+' \uC740\uCD1D'}\`;});\r
  $('mg-tree-map').querySelectorAll('[data-edge]').forEach(el=>{el.classList.toggle('lit',mastered(el.dataset.from));el.classList.toggle('related',el.dataset.edge===selectedSkill||el.dataset.from===selectedSkill);});\r
  const selected=SKILLS.find(k=>k.id===selectedSkill);\r
  $('mg-tree-map').querySelectorAll('[data-skill]').forEach(el=>{el.classList.toggle('prerequisite',selected.req.includes(el.dataset.skill));el.setAttribute('aria-pressed',String(el.dataset.skill===selectedSkill));});\r
  const k=SKILLS.find(k=>k.id===selectedSkill),maxed=level(k.id)>=k.max,missing=[...k.req.filter(id=>!mastered(id)),...((k.anyReq&&!k.anyReq.some(mastered))?k.anyReq:[])];\r
  const unavailable=excluded(k)?'\uB2E4\uB978 \uACBD\uB85C \uC120\uD0DD\uB428':maxed?'\uC2B5\uB4DD \uC644\uB8CC':missing.length?'\uC120\uD589 \uC2A4\uD0AC \uD544\uC694':s.points<cost(k)?\`\uC740\uCD1D \${fmt(cost(k)-s.points)} \uBD80\uC871\`:s.finished?'\uADFC\uBB34 \uC885\uB8CC':s.searching?'\uD0D0\uC0C9 \uC911':s.training?'\uC218\uB828 \uC911':s.jobs.some(j=>!j.auto)?'\uBC1C\uC1A1 \uC911':netBusy?'\uCC98\uB9AC \uD655\uC778 \uC911\u2026':'';\r
  $('mg-skill-detail').innerHTML=\`<div class="mg-detail-icon">\${k.icon}</div><div><h3>\${k.name}</h3><p>\${k.desc}</p><p class="mg-muted">\${missing.length?'\uC120\uD589: '+missing.map(id=>SKILLS.find(x=>x.id===id).name).join(k.anyReq?' \uB610\uB294 ':' + ')+(k.anyReq?' \uC911 \uD558\uB098 \uC644\uB8CC':' \uCD5C\uB300 \uB2E8\uACC4 \uD544\uC694'):(k.req.length?'\uC120\uD589: '+k.req.map(id=>SKILLS.find(x=>x.id===id).name).join(' + ')+' (\uCDA9\uC871)':(k.anyReq?'\uC120\uD589: '+k.anyReq.map(id=>SKILLS.find(x=>k.anyReq&&x.id===id).name).join(' \uB610\uB294 ')+' (\uCDA9\uC871)':'\uC120\uD589 \uC5C6\uC74C \xB7 \uC2DC\uC791 \uC2A4\uD0AC'))} \xB7 \${k.time?\`\uC218\uB828 \${k.time}\uCD08 / \uBAA8\uB4E0 \uC5C5\uBB34 \uC911\uC9C0\`:'\uC989\uC2DC \uC2B5\uB4DD'}</p></div><button id="mg-learn" class="mg-primary" \${excluded(k)||maxed||missing.length||s.points<cost(k)||s.searching||s.training||s.jobs.some(j=>!j.auto)||s.finished||netBusy?'disabled':''}>\${unavailable?\`\${maxed?'':\`\u2726 \${fmt(cost(k))} \uC740\uCD1D<br>\`}\${unavailable}\`:\`\u2726 \${fmt(cost(k))} \uC740\uCD1D<br>\${k.time?'\uC218\uB828 \uC2DC\uC791':'\uC2B5\uB4DD\uD558\uAE30'}\`}</button>\`;\r
  if(s.jobs.some(j=>!j.auto))$('mg-skill-detail').querySelector('.mg-muted').textContent+=' \xB7 \uBC1C\uC1A1 \uC644\uB8CC \uD6C4 \uC2B5\uB4DD \uAC00\uB2A5';\r
  $('mg-learn').onclick=()=>learn(k);\r
 }\r
 function learn(k){\r
  if(window.HeavenNet?.active){window.HeavenNet.command({type:"learn",skill:k.id});updateTree();return;}\r
  if(window.HeavenQA?.paused||s.finished||s.searching||s.training||s.jobs.some(j=>!j.auto)||level(k.id)>=k.max||s.points<cost(k)||!eligible(k))return;\r
  const paid=cost(k);s.points-=paid;qa('skill_purchase',{skill:k.id,paid,trainingSeconds:k.time});\r
  if(k.time){s.training={id:k.id,left:k.time,total:k.time,paid};$('mg-tree').close();$('mg-training-name').textContent=k.name;$('mg-training').dataset.stage='0';$('mg-training-phase').textContent='\uCC9C\uAD6D \uD68C\uC120 \uC5F0\uACB0 \uC911';$('mg-training').showModal();sfx('training-start');raiseFX();emit(70,true);}\r
  else unlock(k);render();updateTree();\r
 }\r
 function unlock(k){sfx('upgrade');if(s.tutorialPaused)finishFirstSkill();s.skills[k.id]=level(k.id)+1;if(k.id==='split'){s.windows={list:true,mail:true};s.tab='mail';}qa('skill_unlocked',{skill:k.id,rank:level(k.id)});if(k.id==='template')$('mg-body').value=BODY;burst(\`\${k.name} \xB7 \uAC01\uC131\`);renderList();render();}\r
 function checkFirstSkill(){\r
  if(s.tutorialSeen||Object.values(s.skills).some(Boolean)||s.jobs.length||!SKILLS.some(k=>!k.req.length&&s.points>=cost(k)))return false;\r
  s.tutorialSeen=true;s.tutorialPaused=true;\r
  root.classList.add('first-skill-tour');$('mg-skill-shade').hidden=false;\r
  root.querySelectorAll('.mg-work,.mg-profile,.mg-fever,.mg-footer').forEach(el=>el.inert=true);\r
  $('mg-tree-open2').scrollIntoView({block:'center',behavior:'instant'});\r
  $('mg-first-skill').showModal();sfx('choir');return true;\r
 }\r
 function finishFirstSkill(){\r
  s.tutorialPaused=false;root.classList.remove('first-skill-tour');$('mg-skill-shade').hidden=true;\r
  root.querySelectorAll('.mg-work,.mg-profile,.mg-fever,.mg-footer').forEach(el=>el.inert=false);\r
  last=performance.now();\r
 }\r
 function startSearch(){\r
  if(window.HeavenNet?.active){window.HeavenNet.command({type:"search"});return;}\r
  const count=storageLimit()-s.book.length;\r
  if(!s.started||window.HeavenQA?.paused||s.finished||s.tutorialPaused||s.training||s.searching||s.jobs.some(j=>!j.auto)||count<=0)return;\r
  const plan=searchPlan();s.searching={...plan,left:plan.total};s.seekClock=0;qa('search_start',{...plan});\r
  $('mg-search-count').textContent=\`\${count}\uBA85 \uCC3E\uAE30 \xB7 \${s.searching.total.toFixed(1)}\uCD08\`;\r
  $('mg-search-progress').style.width='0%';$('mg-search').showModal();sfx('sheep');render();\r
 }\r
 function replenish(count){\r
  const amount=Math.min(count,storageLimit()-s.book.length);\r
  for(let i=0;i<amount;i++)s.book.push(s.cursor++);qa('roster_refill',{count:amount,automatic:!s.searching});\r
  renderList();\r
 }\r
 function tick(){\r
  const now=performance.now(),dt=Math.min(.25,(now-last)/1000);last=now;transmissionSound();\r
  if(window.HeavenNet?.active){if(officeAudioActive&&!s.finished&&!document.hidden&&!s.tutorialPaused&&!window.HeavenQA?.paused){moveBonus(dt);if(s.feverLeft>0){const beat=Math.floor(performance.now()/130);if(beat!==s.rushBeat){s.rushBeat=beat;sfx('rush-note',[784,1047,988,1319,1175,988,1568,1319][beat%8]);}}}return;}\r
  // Active-play clock: hidden tabs pause every system consistently.\r
  if(!s.started||s.finished||document.hidden||window.HeavenQA?.paused||s.tutorialPaused)return;\r
  s.elapsed+=dt;tickRush(dt);window.HeavenQA?.sample();if(s.elapsed>=s.duration){end();return;}\r
  if(s.feverLeft>0)s.feverLeft=Math.max(0,s.feverLeft-dt);\r
  if(s.searching){const done=[];s.jobs.filter(j=>j.auto).forEach(j=>{j.left-=dt;if(j.left<=0)done.push(j);});s.jobs=s.jobs.filter(j=>!done.includes(j));done.forEach(finishJob);tickAngels(dt);const t=s.searching;t.left-=dt;\r
   const spent=t.total-t.left;\r
   const beat=Math.floor(spent/.65);if(t.soundBeat!==beat){t.soundBeat=beat;sfx(beat>0&&beat%8===0?'sheep':'pastoral',[392,440,494,587,523,494,440,392][beat%8]);}\r
   const phase=spent<t.urgent?'\uAE34\uAE09 \uC7AC\uBAA8\uC9D1':spent<t.urgent+t.setup?'\uC678\uADFC \uC900\uBE44':\`\${t.count}\uBA85 \uCC3E\uAE30\`;\r
   $('mg-search-count').textContent=\`\${phase} \xB7 \${Math.max(0,t.left).toFixed(1)}\uCD08 \uB0A8\uC74C\`;\r
   $('mg-search-progress').style.width=\`\${Math.min(100,100*(1-t.left/t.total))}%\`;\r
   if(t.left<=0){replenish(t.count);s.searching=null;qa('search_complete');$('mg-search').close();sfx('delivered');message('\uC783\uC740 \uC591 \uCC3E\uAE30 \uC644\uB8CC. \uC8FC\uC18C\uB85D\uC774 \uBCF4\uCDA9\uB418\uC5C8\uC2B5\uB2C8\uB2E4.');}\r
   render();return;\r
  }\r
  if(s.training){const t=s.training;t.left-=dt;const beat=Math.floor((t.total-t.left)/.8);if(t.soundBeat!==beat){t.soundBeat=beat;sfx('training-step',[262,330,392,523,392,330][beat%6]);}$('mg-training-count').textContent=\`\${Math.ceil(Math.max(0,t.left))}\uCD08\`;$('mg-training-progress').style.width=\`\${100*(1-t.left/t.total)}%\`;$('mg-training-loss').textContent=\`\uD3EC\uAE30\uD55C \uADFC\uBB34 \uC2DC\uAC04 \${Math.floor(t.total-t.left)}\uCD08 \xB7 \uC740\uCD1D \${fmt(t.paid)} \uD22C\uC790\`;trainingFX(t);if(t.left<=0){const k=SKILLS.find(k=>k.id===t.id);s.training=null;$('mg-training').close();unlock(k);}}\r
  else {\r
   const completed=[];s.jobs.forEach(j=>{j.left-=dt;if(j.left<=0)completed.push(j);});s.jobs=s.jobs.filter(j=>j.left>0);completed.forEach(finishJob);\r
   if(checkFirstSkill()){render();return;}\r
   if(level('autoseek')&&s.book.length<storageLimit()){s.seekClock+=dt;if(s.seekClock>=seekTime()){const n=Math.floor(s.seekClock/seekTime());s.seekClock-=n*seekTime();replenish(n);}}else s.seekClock=0;\r
   tickAngels(dt);\r
  }render();\r
 }\r
\r
 function tickAngels(dt){\r
   if(level('auto')){s.autoClock+=dt;if(s.autoClock>=[0,5,2.5,1][level('auto')]){s.autoClock=0;\r
    const targets=Array.from({length:level('rapture')?capacity():1},()=>s.angelCursor--);\r
    if(targets.length){const job={id:++s.jobSerial,angel:(s.jobSerial%level('auto'))+1,recipients:[...targets],count:targets.length,auto:true,left:delay(),duration:delay()};qa('send',{jobId:job.id,recipientIds:job.recipients,count:targets.length,automatic:true});s.jobs.push(job);}\r
   }}\r
 }\r
 function renderAngels(){\r
  const dock=$('mg-angel-dock');if(!dock)return;\r
  if(dock.dataset.rank!==String(level('auto'))){dock.dataset.rank=String(level('auto'));dock.innerHTML=Array.from({length:level('auto')},(_,i)=>\`<section class="angel-terminal"><header>\u2726 ANGEL POST / \${i+1}</header><img src="Resources/HeavenComponents/icons/angel-wings.png" alt=""><b>\uB3C5\uB9BD \uBC1C\uC1A1\uC2E4 \${i+1}</b><small>\uCC9C\uC0AC \uC804\uC6A9 \uBA85\uB2E8 \xB7 \uB0B4 \uBA85\uB2E8 \uC18C\uBAA8 \uC5C6\uC74C</small><p data-angel-state="\${i+1}"></p><div class="angel-meter"><i data-angel-progress="\${i+1}"></i></div></section>\`).join('');}\r
  dock.querySelectorAll('[data-angel-state]').forEach(el=>{const j=s.jobs.find(j=>j.auto&&j.angel===Number(el.dataset.angelState));el.textContent=j?\`\u2709 \${j.count}\uBA85\uC5D0\uAC8C \uBCF4\uB0B4\uB294 \uC911\u2026\`:s.angelResults[el.dataset.angelState]||'\uCC9C\uAD6D \uD68C\uC120 \uB300\uAE30 \uC911\u2026';const bar=dock.querySelector(\`[data-angel-progress="\${el.dataset.angelState}"]\`);bar.style.width=\`\${j?100*(1-j.left/j.duration):s.autoClock/[0,5,2.5,1][level('auto')]*100}%\`;});\r
 }\r
 function rewardBlast(quantity,reward,automatic){\r
  if(automatic&&s.elapsed-(s.lastBlast||0)<.7)return;s.lastBlast=s.elapsed;\r
  const el=document.createElement('div');el.className='reward-blast';el.innerHTML=\`<span>\u2726 \u2727 \u2726</span><b>+\${fmt(quantity)} SOULS!</b><strong>+\${fmt(reward)} \uC740\uCD1D</strong>\`;root.append(el);setTimeout(()=>el.remove(),900);\r
  while(root.querySelectorAll('.reward-blast').length>3)root.querySelector('.reward-blast').remove();\r
 }\r
 function moveBonus(dt){\r
  const el=$('mg-runaway-bonus'),m=s.bonusMotion;if(!el||!m)return;\r
  const maxX=Math.max(0,innerWidth-(el.offsetWidth||175)),maxY=Math.max(0,innerHeight-(el.offsetHeight||120));\r
  if(!reduced){m.x+=m.vx*dt;m.y+=m.vy*dt;let hit=false;\r
   if(m.x<0||m.x>maxX){m.x=m.x<0?-m.x:2*maxX-m.x;m.vx=m.x<maxX/2?Math.abs(m.vx):-Math.abs(m.vx);hit=true;}\r
   if(m.y<0||m.y>maxY){m.y=m.y<0?-m.y:2*maxY-m.y;m.vy=m.y<maxY/2?Math.abs(m.vy):-Math.abs(m.vy);hit=true;}\r
   if(hit)m.bounces++;\r
  }\r
  m.x=Math.max(0,Math.min(maxX,m.x));m.y=Math.max(0,Math.min(maxY,m.y));\r
  el.style.left=m.x+'px';el.style.top=m.y+'px';el.style.setProperty?.('--bonus-bg',['#ffff00','#7cffff','#ff9de9','#aaff60','#ffbf70','#c7b7ff'][m.bounces%6]);el.dataset.bounces=String(m.bounces);\r
 }\r
 function tickRush(dt){\r
  s.bonusLeft=Math.max(0,s.bonusLeft-dt);\r
  if(s.feverLeft>0){const beat=Math.floor(s.elapsed/.13);if(beat!==s.rushBeat){s.rushBeat=beat;sfx('rush-note',[784,1047,988,1319,1175,988,1568,1319,880,1175,1047,1397,1319,1047,1760,1568][beat%16]);}}\r
  if(!s.training&&!s.searching&&!$('mg-tree').open){s.bonusClock+=dt;if(s.bonusClock>=35&&!s.bonusOffer){s.bonusClock=0;s.bonusOffer=6;s.bonusRound++;const el=document.createElement('button');el.id='mg-runaway-bonus';el.className='runaway-bonus';el.innerHTML=\`<small>\uCC9C\uAD6D \uAE34\uAE09 \uD2B9\uD61C!</small><b>\uC740\uCD1D \xD7\${s.bonusRound%3===0?3:2}</b><span>\uC7A1\uC73C\uBA74 8\uCD08! CLICK!!</span>\`;el.onclick=()=>{if(!s.bonusOffer||window.HeavenQA?.paused||s.finished||s.tutorialPaused||s.training||s.searching)return;s.bonusOffer=0;s.bonusLeft=8;s.bonusMult=s.bonusRound%3===0?3:2;qa('bonus_claim',{multiplier:s.bonusMult,seconds:8});el.remove();sfx('fever');emit(120,true);};root.append(el);s.bonusMotion={x:innerWidth*.3,y:innerHeight*.25,vx:Math.max(180,innerWidth*.3),vy:Math.max(140,innerHeight*.3),bounces:0};moveBonus(0);qa('bonus_offer',{seconds:6});}}\r
  if(s.bonusOffer){moveBonus(dt);s.bonusOffer=Math.max(0,s.bonusOffer-dt);if(!s.bonusOffer){$('mg-runaway-bonus')?.remove();qa('bonus_escape');}}\r
  root.classList.toggle('bonus-active',s.bonusLeft>0);\r
  const label=$('mg-bonus-clock');if(label){label.hidden=!s.bonusLeft;label.textContent=\`\u2726 \uC740\uCD1D \xD7\${s.bonusMult} \xB7 \${Math.ceil(s.bonusLeft)}\uCD08\${s.feverLeft?' / RUSH\uC640 \uC911\uCCA9!':''}\`;}\r
 }\r
\r
 function end(){qa('work_end');$('mg-runaway-bonus')?.remove();fxQueue=[];payout=null;if($('mg-payout').matches(':popover-open'))$('mg-payout').hidePopover();s.finished=true;transmissionSound();s.searching=null;s.jobs=[];clearInterval(timer);['mg-tree','mg-training','mg-search'].forEach(id=>$(id).close());$('mg-result-body').innerHTML=\`<strong>\${fmt(s.total)}</strong><p>\uC804\uB3C4 \uC2E4\uC801 \xB7 \uB204\uC801 \uC740\uCD1D \${fmt(s.earned)}</p><p>\${SKILLS.filter(k=>level(k.id)).map(k=>\`\${k.name} \${level(k.id)}\`).join(' \xB7 ')||'\uC624\uC9C1 \uC218\uC791\uC5C5\uC73C\uB85C \uC774\uB8EC \uC131\uACFC'}</p>\${s.training?'<p>\uD3C9\uAC00 \uC2DC\uAC04 \uB3C4\uCC29\uC73C\uB85C \uBBF8\uC644\uB8CC \uC218\uB828\uC740 \uBC18\uC601\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.</p>':''}\`;$('mg-result').showModal();render();if(window.HeavenFlow){$('mg-result').close();window.HeavenFlow.review({id:String(s.rngSeed),name:s.name,score:s.total,earned:s.earned,duration:s.duration});}}\r
 function burst(text){$('mg-burst').textContent=text;$('mg-burst').classList.remove('show');void $('mg-burst').offsetWidth;$('mg-burst').classList.add('show');}\r
 let soundTimes={},noiseBuffer,soundBus,sendVoice,soundMaster,officeAudioActive=true;\r
 function setAudioActive(active){officeAudioActive=!!active;if(!active&&audio){if(soundMaster){soundMaster.gain.cancelScheduledValues(audio.currentTime);soundMaster.gain.setValueAtTime(0,audio.currentTime);}if(sendVoice){try{sendVoice.o.stop();}catch{}sendVoice=null;}}}\r
\r
 function soundOutput(){if(!soundBus){soundBus=audio.createDynamicsCompressor();soundBus.threshold.value=-18;soundBus.ratio.value=6;soundMaster=audio.createGain();soundBus.connect(soundMaster);soundMaster.connect(audio.destination);}return soundBus;}\r
 function transmissionSound(){\r
  if(!audio)return;if(soundMaster)soundMaster.gain.setTargetAtTime(!officeAudioActive||s?.finished||document.hidden||window.HeavenQA?.paused?0:1,audio.currentTime,.015);const job=s?.jobs.find(j=>!j.auto)||s?.jobs[0];const on=officeAudioActive&&job&&s.started&&!s.finished&&!document.hidden&&!window.HeavenQA?.paused&&!s.tutorialPaused&&!s.training;\r
  if(!on){if(sendVoice){sendVoice.g.gain.setTargetAtTime(.0001,audio.currentTime,.025);sendVoice.o.stop(audio.currentTime+.15);sendVoice=null;}return;}\r
  if(!sendVoice){const o=audio.createOscillator(),g=audio.createGain();o.type='triangle';g.gain.value=0;o.connect(g);g.connect(soundOutput());o.start();sendVoice={o,g};}\r
  const progress=Math.max(0,Math.min(1,1-job.left/job.duration));sendVoice.o.frequency.setTargetAtTime(180+progress*progress*1600,audio.currentTime,.04);sendVoice.g.gain.setTargetAtTime(job.auto?.018:.035,audio.currentTime,.025);\r
 }\r
\r
 function sfx(kind,freq=660){\r
  if(!sound||!officeAudioActive||s?.finished||document.hidden||window.HeavenQA?.paused)return;\r
  const now=performance.now();if(now-(soundTimes[kind]||0)<(kind==='type'?38:kind==='delivered'?110:28))return;soundTimes[kind]=now;\r
  try{\r
   audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume();\r
   const t=audio.currentTime;\r
   const note=(hz,dur=.08,offset=0,wave='sine',gain=.045,end=hz)=>{const o=audio.createOscillator(),g=audio.createGain();o.type=wave;o.frequency.setValueAtTime(hz,t+offset);o.frequency.exponentialRampToValueAtTime(Math.max(30,end),t+offset+dur);g.gain.setValueAtTime(.001,t+offset);g.gain.linearRampToValueAtTime(gain,t+offset+.004);g.gain.exponentialRampToValueAtTime(.001,t+offset+dur);o.connect(g);g.connect(soundOutput());o.start(t+offset);o.stop(t+offset+dur+.01);};\r
   const tap=(dur=.035,gain=.05,cutoff=1800)=>{if(!noiseBuffer){noiseBuffer=audio.createBuffer(1,audio.sampleRate*.3,audio.sampleRate);const d=noiseBuffer.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}const n=audio.createBufferSource(),g=audio.createGain(),filter=audio.createBiquadFilter();n.buffer=noiseBuffer;filter.type='lowpass';filter.frequency.value=cutoff;g.gain.setValueAtTime(gain,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);n.connect(filter);filter.connect(g);g.connect(soundOutput());n.start(t);n.stop(t+dur);};\r
   if(kind==='rush-note'){note(freq,.105,0,'square',.028);note(freq/2,.1,0,'triangle',.035);tap(.018,.018,2400);}\r
   else if(kind==='choir'){\r
    // Layered vowel formants and a diffuse tail imitate an open 'ah' choir.\r
    const reverb=audio.createConvolver(),length=Math.floor(audio.sampleRate*2.6),impulse=audio.createBuffer(2,length,audio.sampleRate);\r
    for(let c=0;c<2;c++){const data=impulse.getChannelData(c);for(let i=0;i<length;i++)data[i]=(Math.random()*2-1)*Math.pow(1-i/length,3)*.24;}\r
    reverb.buffer=impulse;const wet=audio.createGain();wet.gain.value=.55;reverb.connect(wet);wet.connect(soundOutput());\r
    [130.81,196,261.63,329.63,392].forEach((hz,index)=>{\r
     const offset=index*.11,voice=audio.createOscillator(),envelope=audio.createGain(),vibrato=audio.createOscillator(),depth=audio.createGain();\r
     voice.type='sawtooth';voice.frequency.setValueAtTime(hz*.985,t+offset);voice.frequency.exponentialRampToValueAtTime(hz,t+offset+.6);voice.detune.value=(index%2?1:-1)*4;\r
     vibrato.frequency.value=4.5+index*.19;depth.gain.value=5;vibrato.connect(depth);depth.connect(voice.detune);\r
     envelope.gain.setValueAtTime(0,t+offset);envelope.gain.linearRampToValueAtTime(.038,t+offset+.65);envelope.gain.setValueAtTime(.032,t+2.1);envelope.gain.exponentialRampToValueAtTime(.0001,t+3.4);\r
     const filters=[[760,5,1],[1150,7,.55],[2700,9,.14]].map(([frequency,q,volume])=>{const f=audio.createBiquadFilter(),g=audio.createGain();f.type='bandpass';f.frequency.value=frequency;f.Q.value=q;g.gain.value=volume;voice.connect(f);f.connect(g);g.connect(envelope);return [f,g];});\r
     envelope.connect(soundOutput());envelope.connect(reverb);voice.start(t+offset);vibrato.start(t+offset);voice.stop(t+3.5);vibrato.stop(t+3.5);\r
     voice.onended=()=>{voice.disconnect();vibrato.disconnect();depth.disconnect();setTimeout(()=>{envelope.disconnect();filters.flat().forEach(n=>n.disconnect());},2800);};\r
    });setTimeout(()=>{reverb.disconnect();wet.disconnect();},6500);\r
   }\r
   else if(kind==='sheep'){\r
    const o=audio.createOscillator(),filter=audio.createBiquadFilter(),g=audio.createGain(),lfo=audio.createOscillator(),depth=audio.createGain();\r
    o.type='sawtooth';o.frequency.setValueAtTime(330,t);o.frequency.exponentialRampToValueAtTime(175,t+.62);filter.type='bandpass';filter.frequency.value=1250;filter.Q.value=2.5;\r
    lfo.frequency.value=13;depth.gain.value=32;lfo.connect(depth);depth.connect(o.frequency);\r
    g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.11,t+.07);g.gain.exponentialRampToValueAtTime(.001,t+.7);\r
    o.connect(filter);filter.connect(g);g.connect(soundOutput());o.start(t);lfo.start(t);o.stop(t+.75);lfo.stop(t+.75);o.onended=()=>[o,filter,g,lfo,depth].forEach(n=>n.disconnect());\r
   }\r
   else if(kind==='pastoral'){note(freq,.53,0,'sine',.045);note(freq/2,.45,0,'triangle',.025);note(freq*1.5,.37,.08,'sine',.012);}\r
   else if(kind==='training-start'){[262,330,392].forEach((f,i)=>note(f,.6,i*.12,'sine',.04));}\r
   else if(kind==='training-step'){note(freq,.5,0,'triangle',.025);note(freq*2,.35,.08,'sine',.02);}\r
   else if(kind==='type'){tap(.025,.035,1100+Math.random()*1700);note(180+Math.random()*100,.035,0,'triangle',.02,90);}\r
   else if(kind==='select'){tap(.03,.04);note(700,.075,0,'sine',.06,1050);}\r
   else if(kind==='open'){note(420,.07,0,'triangle',.04,630);note(840,.10,.055,'sine',.04);}\r
   else if(kind==='close'){note(520,.08,0,'triangle',.035,230);}\r
   else if(kind==='send'){tap(.19,.06,4500);note(240,.19,0,'sine',.045,1500);note(1100,.09,.15,'triangle',.025);}\r
   else if(kind==='delivered'){tap(.055,.04,4200);[784,988,1175,1568].forEach((f,i)=>{note(f,.27,i*.065,'sine',.065);note(f*2,.19,i*.065,'sine',.018);});note(196,.28,0,'triangle',.05);}\r
   else if(kind==='error'){[660,440,660].forEach((f,i)=>note(f,.12,i*.15,'square',.035));}\r
   else if(kind==='failure'){tap(.14,.07,1300);[330,247,165].forEach((f,i)=>note(f,.2,i*.12,'sawtooth',.035,f*.8));}\r
   else if(kind==='startup'){[523,659,784,1047,1319,1568].forEach((f,i)=>{note(f,.24,i*.075,'triangle',.07);note(f*2,.18,i*.075,'sine',.025);});[262,330,392,523].forEach(f=>note(f,.65,.48,'sine',.035));tap(.12,.07,6000);}\r
   else if(kind==='upgrade'){[523,784,1047,1568,2093].forEach((f,i)=>note(f,.3,i*.065,'triangle',.055));}\r
   else if(kind==='fever'){[784,1047,784,1319,1568].forEach((f,i)=>note(f,.19,i*.1,'square',.035));}\r
   else if(kind==='spark')note(freq,.12,0,'triangle',.025,freq*1.3);\r
   else{tap(.025,.035,1400);note(320,.045,0,'sine',.025,180);}\r
  }catch{}\r
 }\r
 document.addEventListener('visibilitychange',()=>transmissionSound());\r
 function tone(freq){sfx('spark',freq);}\r
 function inputWarning(title, detail){qa('input_error',{reason:title});\r
  root.querySelector('.mg-input-warning')?.remove();\r
  const dialog=document.createElement('dialog');dialog.className='mg-input-warning';dialog.setAttribute('aria-label','\uC804\uC1A1\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4');\r
  dialog.innerHTML='<div class="ad-window-title">Glory Mail \u2014 Message Check</div><div class="ad-input-page"><div class="ad-alert-heading"><i aria-hidden="true">!</i><h2>ACTION<br>REQUIRED</h2><i aria-hidden="true">!</i></div><div class="ad-input-subtitle">\uC7A0\uAE50! \uC544\uC9C1 \uBCF4\uB0BC \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.</div><strong class="ad-error-reason"></strong><p class="ad-error-detail"></p><button class="ad-fix-button">\uC9C0\uAE08 \uC218\uC815\uD558\uAE30 <span>CLICK HERE!</span></button><small>\uC785\uB825\uD55C \uB0B4\uC6A9\uC740 \uADF8\uB300\uB85C \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4.</small><div class="ad-bottom-slogan">CHECK YOUR MESSAGE!</div></div><div class="ad-window-status">\u2709 \uC804\uC1A1 \uBCF4\uB958 \xB7 GLORY MAIL 98</div>';\r
\r
  dialog.querySelector('strong').textContent=title;dialog.querySelector('p').textContent=detail;\r
  const close=()=>{dialog.close();dialog.remove();};dialog.querySelector('button').onclick=close;dialog.addEventListener('cancel',e=>{e.preventDefault();close();});root.append(dialog);dialog.showModal();sfx('error');\r
 }\r
 function showMailFailure(failed, passed){\r
  root.querySelector('.mg-failure-toast')?.remove();\r
  const toast=document.createElement('section');toast.className='mg-failure-toast';toast.setAttribute('role','alert');\r
  toast.innerHTML=\`<div class="ad-window-title">Heaven Post \u2014 Delivery Alert</div><div class="ad-failure-page"><div class="ad-failure-kicker">\uCC9C\uAD6D \uC6B0\uD3B8\uAD6D \uAE34\uAE09 \uC18D\uBCF4</div><h2>DELIVERY<br><em>FAILED!</em></h2><div class="ad-failure-strip">\${passed?'\uC77C\uBD80 \uBA54\uC77C\uC774 \uB3C4\uCC29\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4!':'\uB2F9\uC2E0\uC758 \uBA54\uC77C\uC774 \uB3C4\uCC29\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4!'}</div><div class="ad-delivery-count"><span class="ad-stop" aria-hidden="true">STOP<br>!</span><strong>\${fmt(failed)}\uAC74 \uC2E4\uD328\${passed?\`<small>\${fmt(passed)}\uAC74\uC740 \uBC30\uB2EC \uC644\uB8CC</small>\`:''}</strong><img src="Resources/HeavenComponents/icons/winged-mail.png" alt=""></div><p>\${level('retry')?'\uC790\uB3D9 \uC7AC\uC2DC\uB3C4 \uC911\uC785\uB2C8\uB2E4.<br>\uCC9C\uC0AC\uAC00 \uB2E4\uC2DC \uBC30\uB2EC\uD558\uACE0 \uC788\uC2B5\uB2C8\uB2E4!':'\uC774\uBC88 \uC218\uC2E0\uC778\uB4E4\uC740 \uBA85\uB2E8\uC5D0\uC11C \uCC98\uB9AC\uB418\uC5C8\uC2B5\uB2C8\uB2E4.<br>\uC2E4\uD328\uD55C \uBA54\uC77C\uC5D0\uB294 \uBCF4\uC0C1\uC774 \uC9C0\uAE09\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.'}</p><div class="ad-failure-banner">\${level('retry')?'TRY AGAIN! \u21BB':'NO DELIVERY. NO GLORY.'}</div></div><div class="ad-window-status">\${level('retry')?'\uC7AC\uC5F0\uACB0 \uC911\u2026':'\uBC18\uC1A1 \uD1B5\uC9C0 \xB7 \uC7A0\uC2DC \uD6C4 \uC790\uB3D9\uC73C\uB85C \uB2EB\uD799\uB2C8\uB2E4.'}</div><div class="ad-expiry"><i style="animation-duration:\${level('retry')?1800:3600}ms"></i></div>\`;\r
\r
  root.append(toast);sfx('failure');\r
  setTimeout(()=>toast.remove(),level('retry')?1800:3600);\r
 }\r
 function collectGrace(reward){\r
  const wallet=$('mg-wallet'), source=$('mg-send'), r=wallet.getBoundingClientRect();\r
  const origin=source.getBoundingClientRect();\r
  const chip=document.createElement('div');chip.className='grace-pickup';chip.setAttribute('aria-hidden','true');\r
  chip.innerHTML=\`<img src="Resources/HeavenComponents/icons/coins.png" alt=""><b>+\${fmt(reward)}</b>\`;\r
  const x=origin.width&&origin.top>0?Math.min(innerWidth-110,origin.x+origin.width*.55):innerWidth*.55;\r
  const y=origin.width&&origin.top>0?Math.min(innerHeight-80,origin.y):innerHeight*.5;\r
  chip.style.left=x+'px';chip.style.top=y+'px';root.append(chip);\r
  while(root.querySelectorAll('.grace-pickup').length>8)root.querySelector('.grace-pickup').remove();\r
  const destinationX=Math.max(0,Math.min(innerWidth-80,r.x+24));\r
  const destinationY=Math.max(0,Math.min(innerHeight-50,r.y+16));\r
  const animation=chip.animate(reduced?[\r
   {opacity:1},{opacity:0}\r
  ]:[{transform:'translate(0,0) scale(.7)',opacity:0},{transform:'translate(0,-35px) scale(1.15)',opacity:1,offset:.2},{transform:'translate(0,-45px) scale(1)',opacity:1,offset:.48},{transform:\`translate(\${destinationX-x}px,\${destinationY-y}px) scale(.35)\`,opacity:.8}],{duration:reduced?550:1000,easing:'ease-in',fill:'forwards'});\r
  animation.onfinish=()=>{chip.remove();if(!wallet.isConnected)return;wallet.animate([{filter:'brightness(1)',transform:'scale(1)'},{filter:'brightness(1.35)',transform:'scale(1.045)'},{filter:'brightness(1)',transform:'scale(1)'}],{duration:reduced?0:260});};\r
 }\r
 function delivery(count,reward){\r
  // Visual variety must not consume the random sequence used for delivery success.\r
  const serial=s.deliverySerial=(s.deliverySerial||0)+1;\r
  const variants=[['dove','crown','\uBE44\uB458\uAE30 \uBD80\uC7A5\uB2D8 \uB0A9\uC2DC\uC624!','\uD2B9\uAE09 \uC2B9\uC9C4? \uC544\uB2C8, \uD2B9\uAE09 \uBC30\uC1A1!'],['winged-mail','trumpet','\uBD09\uD22C\uAC00 \uB098\uD314\uC744 \uBD84\uB2E4!','\uD55C \uD1B5 \uB354! \uD55C \uC601\uD63C \uB354!'],['trophy','angel-wings','\uC2E4\uC801\uC774 \uB0A0\uC544\uC624\uB978\uB2E4!','\uCD95\uD558\uD569\uB2C8\uB2E4! \uB2E4\uC74C \uC5C5\uBB34\uAC00 \uB3C4\uCC29\uD588\uC2B5\uB2C8\uB2E4.']];\r
  const [actor,hat,title,note]=variants[(serial-1)%variants.length];\r
  const existing=root.querySelectorAll('.mg-mail-parade');\r
  // Keep rapid automatic deliveries readable instead of stacking a wall of effects.\r
  if(existing.length>=2){const newest=existing[existing.length-1];newest.dataset.count=Number(newest.dataset.count)+count;newest.querySelector('.parade-count').textContent=fmt(Number(newest.dataset.count))+'\uD1B5 \uBC30\uB2EC \uC644\uB8CC!';return;}\r
  const parade=document.createElement('div');parade.className='mg-mail-parade parade-'+actor;parade.dataset.count=count;parade.setAttribute('aria-hidden','true');\r
  parade.style.top=(serial%2?48:65)+'%';\r
  parade.innerHTML=\`<div class="parade-trail">\u2726\u3000\u2727\u3000\u2726</div><div class="parade-mascot"><img class="parade-actor" src="Resources/HeavenComponents/icons/\${actor}.png" alt=""><img class="parade-hat" src="Resources/HeavenComponents/icons/\${hat}.png" alt=""></div><div class="parade-shout"><small>\${title}</small><b class="parade-count">\${fmt(count)}\uD1B5 \uBC30\uB2EC \uC644\uB8CC!</b><em>\${note}</em></div><span class="parade-stars">\u2727<br>\u2726</span>\`;\r
  root.append(parade);\r
  const distance=Math.min(innerWidth-30,650);\r
  const animation=parade.animate(reduced?[{opacity:0},{opacity:1,offset:.15},{opacity:1,offset:.8},{opacity:0}]:[\r
   {transform:\`translate(-\${distance}px,25px) rotate(-9deg) scale(.7)\`,opacity:0},\r
   {transform:'translate(-50%,0) rotate(3deg) scale(1.06)',opacity:1,offset:.22},\r
   {transform:'translate(-48%,-12px) rotate(-2deg) scale(1)',opacity:1,offset:.7},\r
   {transform:\`translate(\${innerWidth/2+80}px,-65px) rotate(10deg) scale(.8)\`,opacity:0}\r
  ],{duration:reduced?1300:2700,easing:'ease-in-out',fill:'forwards'});\r
  animation.onfinish=()=>parade.remove();setTimeout(()=>parade.remove(),3000);\r
 }\r
\r
 function raiseFX(){const c=$('mail-fx');if(c.showPopover){if(c.matches(':popover-open'))c.hidePopover();c.showPopover();}}\r
 function celebrate(title,count,note,gold){\r
  const now=performance.now();\r
  if(now-lastFX<180&&!gold)return;\r
  lastFX=now;raiseFX();\r
  payout={start:now,end:now+1500,count,title};\r
  $('mg-payout-title').textContent=title;$('mg-payout-note').textContent=note;\r
  $('mg-payout').classList.toggle('big',!reduced&&(gold||count>=20));\r
  if(!$('mg-payout').matches(':popover-open'))$('mg-payout').showPopover();\r
  const hits=reduced?2:Math.min(16,4+Math.ceil(Math.log2(count+1))*2);\r
  for(let i=0;i<hits&&fxQueue.length<60;i++)fxQueue.push({at:now+i*55,n:reduced?2:10+Math.min(count,18),gold:gold||i%3===0,freq:330+[0,4,7,12,16,19][i%6]*35});\r
  if(!reduced){const w=root.querySelector('.mg-work');w.classList.remove('impact');void w.offsetWidth;w.classList.add('impact');}\r
  burst(title);\r
 }\r
 function trainingFX(t){\r
  const progress=1-t.left/t.total,stage=Math.min(3,Math.floor(progress*4));\r
  $('mg-training').dataset.stage=String(stage);\r
  const words=['CONNECT \xB7 \uCC9C\uAD6D \uD68C\uC120 \uC811\uC18D','DOWNLOAD \xB7 \uC740\uCD1D \uC218\uC2E0 \uC911','REACH!! \xB7 \uAC01\uC131 \uC784\uBC15','SUPER REACH!! \xB7 \uC124\uCE58 \uC644\uB8CC \uC9C1\uC804'];\r
  $('mg-training-phase').textContent=words[stage];\r
  const beat=Math.floor((t.total-t.left)*(reduced?2:5+stage*4));\r
  if(t.beat!==beat){t.beat=beat;const chars=['\u271F','\u2709','7','\u2726','\u2605'];$('mg-training').querySelectorAll('.mg-training-reels span').forEach((el,i)=>el.textContent=t.left<.7?'7':chars[(beat+i*2)%chars.length]);if(!reduced)emit(3+stage*2,stage>1);}\r
  const second=Math.ceil(t.left);if(t.second!==second){t.second=second;tone(330+stage*220);}\r
 }\r
 function emit(n,gold){if(reduced)n=Math.min(n,4);for(let i=0;i<n&&particles.length<420;i++)particles.push({x:innerWidth*(.2+Math.random()*.6),y:innerHeight*(.48+Math.random()*.15),vx:(Math.random()-.5)*1200,vy:-180-Math.random()*800,life:.7+Math.random(),age:0,gold});}\r
 let drawLast=0;\r
 function draw(now){\r
  if(!document.hidden){const ready=fxQueue.filter(e=>e.at<=now);fxQueue=fxQueue.filter(e=>e.at>now);ready.forEach(e=>{emit(e.n,e.gold);tone(e.freq);});}else{fxQueue=[];}\r
  if(payout){$('mg-payout-count').textContent=fmt(payout.count*Math.min(1,(now-payout.start)/550));if(now>=payout.end){$('mg-payout').hidePopover();payout=null;}}\r
  const c=$('mail-fx');if(!c)return;const ctx=c.getContext('2d');const dt=Math.min(.04,(now-drawLast)/1000||.016);drawLast=now;if(c.width!==innerWidth||c.height!==innerHeight){c.width=innerWidth;c.height=innerHeight;}ctx.clearRect(0,0,c.width,c.height);particles=particles.filter(p=>p.age<p.life);for(const p of particles){p.age+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=400*dt;ctx.globalAlpha=1-p.age/p.life;ctx.fillStyle=p.gold?'#ffcb42':'#e9fbff';ctx.shadowColor=p.gold?'#ffad00':'#73aaff';ctx.shadowBlur=12;ctx.font=p.gold?'bold 30px Courier New':'bold 26px Courier New';ctx.fillText(p.gold?'\u2726':'\u2709',p.x,p.y);}ctx.globalAlpha=1;frame=requestAnimationFrame(draw);}\r
\r
 let onlineBook='',onlineSkill='',onlineEvent=0,onlineFirstHint=false;\r
 function applyOnline(snapshot,events){\r
  if(!root){start(snapshot.name,{remote:true,seed:snapshot.rngSeed});$('mg-intro').close();sfx('startup');}\r
  window.HeavenNet?.restoreMail();const previousSkills={...s.skills},windows={...s.windows},tabName=s.tab,selected=s.selected.filter(id=>snapshot.book.includes(id)),motion=s.bonusMotion;\r
  const tourActive=root.classList.contains('first-skill-tour');s={...snapshot,settledJobs:new Set(snapshot.settledJobs),windows,tab:tabName,selected,bonusMotion:motion};s.tutorialPaused=tourActive;\r
  if(s.skills.split&&!previousSkills.split){s.windows={list:true,mail:true};s.tab='mail';}\r
  if(s.skills.template&&!previousSkills.template)$('mg-body').value=BODY;\r
  const bookKey=JSON.stringify([s.book,s.skills,s.selected]);if(bookKey!==onlineBook){onlineBook=bookKey;renderList();}\r
  for(const e of events){if(e.seq<=onlineEvent)continue;onlineEvent=e.seq;\r
   if(e.type==='input_error'){window.HeavenNet?.rejectSend(e);inputWarning(e.reason,e.detail);}\r
   if(e.type==='send'){window.HeavenNet?.sent(e);s.selected=[];renderList();sfx('send');}\r
   if(e.type==='delivery'){if(e.passed){const quantity=e.passed*(e.automatic&&!level('rapture')?1:echo());collectGrace(e.reward);delivery(quantity,e.reward);rewardBlast(quantity,e.reward,e.automatic);emit(65,true);sfx('delivered');message(\`+\${quantity} \uC804\uB3C4 / +\${e.reward} \uC740\uCD1D\`);}else if(!e.automatic)showMailFailure(e.failed,0);if(!e.automatic){$('mg-delivery-summary').hidden=false;$('mg-delivery-summary').textContent=\`\uC131\uACF5 \${e.passed}\uBA85 / \uC2E4\uD328 \${e.failed}\uBA85\`;}}\r
   if(e.type==='skill_unlocked'){sfx('upgrade');if(e.skill==='template')$('mg-body').value=BODY;}\r
   if(e.type==='search_start')sfx('sheep');if(e.type==='bonus_claim'){sfx('fever');emit(120,true);}\r
  }\r
  const hasSkill=Object.values(s.skills).some(Boolean);\r
  if((hasSkill||s.finished)&&root.classList.contains('first-skill-tour')){$('mg-first-skill').close();finishFirstSkill();}\r
  if(!s.finished&&!hasSkill&&!root.classList.contains('first-skill-tour')&&!onlineFirstHint&&!s.training&&!s.searching&&!s.jobs.length&&SKILLS.some(k=>eligible(k)&&s.points>=cost(k))){s.tutorialSeen=false;onlineFirstHint=true;if($('mg-tree').open)$('mg-tree').close();checkFirstSkill();$('mg-first-skill').querySelector('.blessing-wire span').textContent='\uCCAB \uC2A4\uD0AC \uC548\uB0B4';$('mg-first-skill').querySelector('.blessing-clock').innerHTML='\uCCAB \uC2A4\uD0AC\uC744 \uBC30\uC6B0\uBA74 \uC5C5\uBB34\uB97C \uACC4\uC18D\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.<br><b>\uBA40\uD2F0\uD50C\uB808\uC774\uC758 \uACF5\uC6A9 \uADFC\uBB34 \uC2DC\uAC04\uC740 \uACC4\uC18D \uD750\uB985\uB2C8\uB2E4.</b>';}\r
  if(s.searching){const t=s.searching;$('mg-search-count').textContent=\`\${t.count}\uBA85 \uCC3E\uAE30 \xB7 \${Math.max(0,t.left).toFixed(1)}\uCD08\`;$('mg-search-progress').style.width=\`\${100*(1-t.left/t.total)}%\`;if(!$('mg-search').open)$('mg-search').showModal();}else $('mg-search').close();\r
  if(s.training){const t=s.training;$('mg-tree').close();$('mg-training-name').textContent=SKILLS.find(k=>k.id===t.id).name;$('mg-training-count').textContent=\`\${Math.ceil(t.left)}\uCD08\`;$('mg-training-progress').style.width=\`\${100*(1-t.left/t.total)}%\`;if(!$('mg-training').open){$('mg-training').showModal();sfx('training-start');}}else $('mg-training').close();\r
  if(s.bonusOffer&&!$('mg-runaway-bonus')){const b=document.createElement('button');b.id='mg-runaway-bonus';b.className='runaway-bonus';b.innerHTML=\`<small>\uCC9C\uAD6D \uAE34\uAE09 \uD2B9\uD61C!</small><b>\uC740\uCD1D \xD7\${s.bonusRound%3===0?3:2}</b><span>\uC7A1\uC73C\uBA74 8\uCD08! CLICK!!</span>\`;b.onclick=()=>window.HeavenNet.command({type:'bonus'});root.append(b);s.bonusMotion={x:innerWidth*.3,y:innerHeight*.25,vx:innerWidth*.3,vy:innerHeight*.3,bounces:0};}else if(!s.bonusOffer)$('mg-runaway-bonus')?.remove();\r
  root.classList.toggle('bonus-active',s.bonusLeft>0);$('mg-bonus-clock').hidden=!s.bonusLeft;$('mg-bonus-clock').textContent=\`\u2726 \uC740\uCD1D \xD7\${s.bonusMult} \xB7 \${Math.ceil(s.bonusLeft)}\uCD08\`;render();\r
 }\r
 window.HeavenMail={start};\r
 if(window.HeavenMail)window.HeavenMail.setAudioActive=setAudioActive;\r
 if(window.HeavenMail)window.HeavenMail.applyOnline=applyOnline;\r
})();\r
\r
\r
` : f.get(k) || "";
      exports.writeFileSync = (k, v) => f.set(k, v);
      exports.renameSync = (k, v) => {
        f.set(v, f.get(k));
        f.delete(k);
      };
    }
  });

  // shim:path
  var require_path = __commonJS({
    "shim:path"(exports) {
      exports.join = (...a) => a.join("/");
      exports.resolve = exports.join;
      exports.extname = () => "";
    }
  });

  // ../shared/deposits.js
  var require_deposits = __commonJS({
    "../shared/deposits.js"(exports, module) {
      (function(root) {
        "use strict";
        const sites = [{ "id": "pit0", "index": 0, "name": "\uD669\uAE08 \uCDA9\uB3CC \uBD84\uD654\uAD6C", "terrain": 0, "rate": 3, "reserve": 1200, "pressure": 1.6, "density": 0.485, "condition": "\uBCF4\uD1B5 \uAE30\uC555" }, { "id": "pit1", "index": 1, "name": "\uC801\uC0C9 \uAD7D\uC774 \uD611\uACE1", "terrain": 1, "rate": 3, "reserve": 1200, "pressure": 1.6, "density": 0.485, "condition": "\uBCF4\uD1B5 \uAE30\uC555" }, { "id": "pit2", "index": 2, "name": "\uCCAD\uB85D \uACC4\uB2E8\uC2DD \uAD11\uC0B0", "terrain": 2, "rate": 3, "reserve": 1200, "pressure": 1.6, "density": 0.485, "condition": "\uBCF4\uD1B5 \uAE30\uC555" }, { "id": "pit3", "index": 3, "name": "\uD751\uC694\uC11D \uCCA8\uD0D1 \uC232", "terrain": 3, "rate": 3, "reserve": 1200, "pressure": 1.6, "density": 0.485, "condition": "\uBCF4\uD1B5 \uAE30\uC555" }, { "id": "pit4", "index": 4, "name": "\uC9C0\uD558 \uC11D\uC8FC \uB3D9\uAD74", "terrain": 4, "rate": 3, "reserve": 1200, "pressure": 1.6, "density": 0.485, "condition": "\uBCF4\uD1B5 \uAE30\uC555" }, { "id": "pit5", "index": 5, "name": "\uC6A9\uC554 \uC5F4\uACE1", "terrain": 5, "rate": 7.5, "reserve": 3e3, "pressure": 1.01, "density": 0.643, "condition": "\uC800\uC555 \xB7 \uADE0\uC5F4 \uBC1C\uB2EC" }, { "id": "pit6", "index": 6, "name": "\uC7BF\uBE5B \uCDA9\uB3CC \uBD84\uC9C0", "terrain": 0, "rate": 4.5, "reserve": 1800, "pressure": 1.31, "density": 0.538, "condition": "\uBCF4\uD1B5 \uAE30\uC555" }, { "id": "pit7", "index": 7, "name": "\uACE0\uC555 \uC808\uBCBD \uD611\uACE1", "terrain": 1, "rate": 1.5, "reserve": 600, "pressure": 2.26, "density": 0.432, "condition": "\uACE0\uC555 \xB7 \uCE58\uBC00\uD55C \uC554\uBC18" }, { "id": "pit8", "index": 8, "name": "\uC2EC\uBD80 \uACC4\uB2E8 \uAD11\uC0B0", "terrain": 2, "rate": 9, "reserve": 3600, "pressure": 0.92, "density": 0.695, "condition": "\uC800\uC555 \xB7 \uADE0\uC5F4 \uBC1C\uB2EC" }, { "id": "pit9", "index": 9, "name": "\uAC80\uC740 \uC1A1\uACF3 \uC232", "terrain": 3, "rate": 2, "reserve": 800, "pressure": 1.96, "density": 0.45, "condition": "\uACE0\uC555 \xB7 \uCE58\uBC00\uD55C \uC554\uBC18" }, { "id": "pit10", "index": 10, "name": "\uBC00\uD3D0 \uC11D\uD68C \uB3D9\uAD74", "terrain": 4, "rate": 6, "reserve": 2400, "pressure": 1.13, "density": 0.59, "condition": "\uC800\uC555 \xB7 \uADE0\uC5F4 \uBC1C\uB2EC" }, { "id": "pit11", "index": 11, "name": "\uBD89\uC740 \uC9C0\uC5F4 \uADE0\uC5F4", "terrain": 5, "rate": 3.5, "reserve": 1400, "pressure": 1.48, "density": 0.503, "condition": "\uBCF4\uD1B5 \uAE30\uC555" }, { "id": "pit12", "index": 12, "name": "\uD669\uC0B0 \uBD84\uD654 \uBD84\uC9C0", "terrain": 0, "rate": 8, "reserve": 3200, "pressure": 0.98, "density": 0.66, "condition": "\uC800\uC555 \xB7 \uADE0\uC5F4 \uBC1C\uB2EC" }, { "id": "pit13", "index": 13, "name": "\uBD95\uAD34\uD55C \uAD7D\uC774\uAE38", "terrain": 1, "rate": 2.5, "reserve": 1e3, "pressure": 1.75, "density": 0.468, "condition": "\uACE0\uC555 \xB7 \uCE58\uBC00\uD55C \uC554\uBC18" }, { "id": "pit14", "index": 14, "name": "\uB178\uB780 \uCC44\uAD74 \uB2E8\uAD6C", "terrain": 2, "rate": 5, "reserve": 2e3, "pressure": 1.24, "density": 0.555, "condition": "\uBCF4\uD1B5 \uAE30\uC555" }, { "id": "pit15", "index": 15, "name": "\uCE68\uBB35\uC758 \uCCA8\uD0D1", "terrain": 3, "rate": 9, "reserve": 3600, "pressure": 0.92, "density": 0.695, "condition": "\uC800\uC555 \xB7 \uADE0\uC5F4 \uBC1C\uB2EC" }, { "id": "pit16", "index": 16, "name": "\uACE0\uC555 \uACB0\uC815 \uB3D9\uAD74", "terrain": 4, "rate": 1.5, "reserve": 600, "pressure": 2.26, "density": 0.432, "condition": "\uACE0\uC555 \xB7 \uCE58\uBC00\uD55C \uC554\uBC18" }, { "id": "pit17", "index": 17, "name": "\uBD88\uAF43 \uB2E8\uCE35 \uC9C0\uB300", "terrain": 5, "rate": 6, "reserve": 2400, "pressure": 1.13, "density": 0.59, "condition": "\uC800\uC555 \xB7 \uADE0\uC5F4 \uBC1C\uB2EC" }, { "id": "pit18", "index": 18, "name": "\uBA54\uB9C8\uB978 \uC6B4\uC11D \uBD84\uC9C0", "terrain": 0, "rate": 4, "reserve": 1600, "pressure": 1.39, "density": 0.52, "condition": "\uBCF4\uD1B5 \uAE30\uC555" }, { "id": "pit19", "index": 19, "name": "\uD48D\uD654\uB41C \uC720\uD669 \uD611\uACE1", "terrain": 1, "rate": 7, "reserve": 2800, "pressure": 1.05, "density": 0.625, "condition": "\uC800\uC555 \xB7 \uADE0\uC5F4 \uBC1C\uB2EC" }];
        const endgame = Object.freeze({ start: 420, dry: 470, empty: 478, fall: 480 });
        const fraction = (seconds) => Math.max(0, Math.min(1, (endgame.dry - seconds) / (endgame.dry - endgame.start)));
        const capacity = (seconds) => Math.max(0, Math.min(1, (endgame.empty - seconds) / (endgame.empty - endgame.dry)));
        const api = Object.freeze({ endgame, fraction, capacity, sites: Object.freeze(sites.map(Object.freeze)), get: (id) => sites[typeof id === "string" ? Number(id.replace(/^pit/, "")) : id], referenceClicksPerSecond: 2 });
        if (typeof module !== "undefined") module.exports = api;
        else root.DepositCatalog = api;
      })(typeof window === "undefined" ? globalThis : window);
    }
  });

  // ../hell-lab/pair.cjs
  var require_pair = __commonJS({
    "../hell-lab/pair.cjs"(exports, module) {
      "use strict";
      var { sites } = require_deposits();
      function createPair() {
        return { epoch: Date.now().toString(36), pro: { id: null, seen: 0 }, lite: { id: null, seen: 0 }, assignment: { pit: 0, revision: 1, by: "NPC" }, total: 0, shipped: /* @__PURE__ */ new Set(), status: { mode: "mining", paused: false }, broken: false, pressure: 0, lastWhipAt: 0, whips: /* @__PURE__ */ new Set(), nextNpc: Date.now() + 45e3 };
      }
      function live(p, role, now = Date.now()) {
        return !!p[role].id && now - p[role].seen < 12e3;
      }
      function view(p, now = Date.now()) {
        if (!live(p, "pro", now) && live(p, "lite", now) && now >= p.nextNpc) {
          p.assignment = { pit: (p.assignment.pit + 7) % sites.length, revision: p.assignment.revision + 1, by: "NPC" };
          p.nextNpc = now + 45e3;
        }
        return { epoch: p.epoch, proOnline: live(p, "pro", now), liteOnline: live(p, "lite", now), assignment: p.assignment, total: p.total, status: p.status, broken: live(p, "pro", now) && p.broken, pressure: p.pressure, lastWhipAt: p.lastWhipAt };
      }
      function command(p, b, now = Date.now()) {
        const role = b.role;
        if (!["pro", "lite"].includes(role) || typeof b.clientId !== "string" || b.clientId.length > 100) throw Object.assign(Error("Invalid role"), { status: 400 });
        if (live(p, role, now) && p[role].id !== b.clientId) throw Object.assign(Error("\uC774 \uC5ED\uD560\uC740 \uB2E4\uB978 \uD0ED\uC774 \uC0AC\uC6A9 \uC911\uC785\uB2C8\uB2E4. \uAE30\uC874 \uD0ED\uC744 \uB2EB\uACE0 12\uCD08 \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694."), { status: 409 });
        p[role] = { id: b.clientId, seen: now };
        if (role === "pro") {
          p.nextNpc = now + 45e3;
          if (b.command === "assign") {
            if (!Number.isInteger(b.pit) || b.pit < 0 || b.pit >= sites.length) throw Object.assign(Error("Invalid deposit"), { status: 400 });
            if (p.assignment.pit !== b.pit) p.assignment = { pit: b.pit, revision: p.assignment.revision + 1, by: "PRO 01" };
          }
          if (b.command === "whip") {
            if (b.whipId !== void 0 && (typeof b.whipId !== "string" || b.whipId.length > 100)) throw Object.assign(Error("Invalid whip ID"), { status: 400 });
            const key = b.whipId && b.clientId + ":" + b.whipId;
            if (!key || !p.whips.has(key)) {
              if (key) {
                p.whips.add(key);
                if (p.whips.size > 1024) p.whips.delete(p.whips.values().next().value);
              }
              p.pressure++;
              p.lastWhipAt = now;
            }
          }
          if (typeof b.broken === "boolean") p.broken = b.broken;
        } else {
          if (b.mode) p.status = { mode: ["mining", "rave", "rest"].includes(b.mode) ? b.mode : "mining", paused: !!b.paused };
          if (b.pit === p.assignment.pit && b.revision === p.assignment.revision && Number.isInteger(b.remaining) && b.remaining >= 0 && b.remaining <= sites[b.pit].reserve) {
            p.status.mine = { pit: b.pit, revision: b.revision, remaining: b.remaining };
          }
          if (b.command === "npc") {
            if (live(p, "pro", now)) throw Object.assign(Error("PRO \uC811\uC18D \uC911\uC5D0\uB294 NPC \uBA85\uB839\uC744 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4."), { status: 409 });
            p.assignment = { pit: (p.assignment.pit + 7) % sites.length, revision: p.assignment.revision + 1, by: "NPC" };
            p.nextNpc = now + 45e3;
          }
          if (b.command === "ship") {
            if (live(p, "pro", now) && p.broken) throw Object.assign(Error("\uACF5\uAE09\uC120\uC774 \uB04A\uACA8 \uC218\uB808\uB97C \uBCF4\uB0BC \uC218 \uC5C6\uC2B5\uB2C8\uB2E4."), { status: 409 });
            if (!Number.isInteger(b.amount) || b.amount < 1 || b.amount > 12 || typeof b.shipmentId !== "string" || b.shipmentId.length > 1024) throw Object.assign(Error("Invalid shipment"), { status: 400 });
            const key = b.clientId + ":" + b.shipmentId;
            if (!p.shipped.has(key)) {
              p.shipped.add(key);
              p.total += b.amount;
            }
          }
        }
        return view(p, now);
      }
      module.exports = { createPair, command, view };
    }
  });

  // ../hell-lab/model.js
  var require_model = __commonJS({
    "../hell-lab/model.js"(exports, module) {
      (function(root) {
        "use strict";
        const Catalog = typeof module !== "undefined" ? require_deposits() : root.DepositCatalog;
        const sites = Catalog.sites, site = (s) => sites[typeof s === "number" ? s : s.pit];
        const rules = { cartCapacity: 12, storageCapacity: 50, raveSeconds: 15, portraitCost: 5, patronTarget: 10, mineReach: 9, whipSeconds: 3, whipPower: 2, tileSize: 3 };
        const patrons = [{ id: "gaga", name: "Lady Gaga" }, { id: "nasx", name: "Lil Nas X" }, { id: "britney", name: "Britney Spears" }, { id: "madonna", name: "Madonna" }, { id: "manson", name: "Marilyn Manson" }];
        const giftDue = (s) => patrons.reduce((sum, p) => sum + Math.max(0, rules.patronTarget - (s.patronGifts[p.id] || 0)), 0);
        const themes = [{ name: "\uD669\uAE08 \uCDA9\uB3CC \uBD84\uD654\uAD6C", sky: "#1c102f", fog: "#654032", ground: ["#665521", "#807133", "#9b8540", "#514528"], ore: "#f2d43b", mount: "#4c343d" }, { name: "\uC801\uC0C9 \uAD7D\uC774 \uD611\uACE1", sky: "#260c13", fog: "#aa432e", ground: ["#6c3127", "#90422b", "#b35831", "#50231f"], ore: "#ffe65d", mount: "#592334" }, { name: "\uCCAD\uB85D \uACC4\uB2E8\uC2DD \uAD11\uC0B0", sky: "#100b07", fog: "#51432b", ground: ["#3d3822", "#585333", "#746b39", "#28281b"], ore: "#d4f046", mount: "#292518" }, { name: "\uD751\uC694\uC11D \uCCA8\uD0D1 \uC232", sky: "#140a29", fog: "#664178", ground: ["#39294b", "#4f3a61", "#65506d", "#241e36"], ore: "#efbc52", mount: "#362849" }, { name: "\uC9C0\uD558 \uC11D\uC8FC \uB3D9\uAD74", sky: "#070a0e", fog: "#27353b", ground: ["#333c40", "#49514e", "#59605a", "#252e33"], ore: "#e7ca64", mount: "#172027" }, { name: "\uC6A9\uC554 \uC5F4\uACE1", sky: "#1c0707", fog: "#742c20", ground: ["#482721", "#37201e", "#673629", "#251c1c"], ore: "#ffd864", mount: "#3a1a15" }];
        const hash = (x, z, seed) => {
          const v = Math.sin(x * 127.1 + z * 311.7 + seed * 74.7) * 43758.5453;
          return v - Math.floor(v);
        };
        const heightCache = /* @__PURE__ */ new Map();
        function rawHeight(pit, x, z) {
          const family = pit % 6, variant = Math.floor(pit / 6), angle = variant * 0.22, c = Math.cos(angle), sn = Math.sin(angle), u = x * c - z * sn, v = x * sn + z * c, r = Math.hypot(u, v), wave = Math.sin(u * 0.19 + variant) * Math.cos(v * 0.17) * 0.35;
          if (family === 0) {
            const radius = 23 + variant * 2;
            return -3 + Math.min(1, r / radius) ** 2 * 5 + Math.exp(-(((r - radius - 5) / 5) ** 2)) * (10 + variant * 2) + wave;
          }
          if (family === 1) {
            const center = Math.sin(v * 0.09 + variant * 0.4) * (5 + variant), side = Math.abs(u - center);
            return -0.6 + Math.sin(v * 0.12) * 0.3 + Math.min(19, Math.max(0, side - 5) * (1.35 + variant * 0.08));
          }
          if (family === 2) {
            const radius = Math.max(Math.abs(u + v * 0.15), Math.abs(v - u * 0.15));
            return -3 + Math.floor(radius / (7 + variant * 0.6)) * 2.6;
          }
          if (family === 3) {
            let y = wave;
            const pillars = [[-12, 13], [9, 15], [17, -3], [-15, -15], [1, 26], [-25, 1], [27, 23]];
            for (let i = 0; i < pillars.length; i++) {
              const [a, b] = pillars[i], d = Math.hypot(u - a - Math.sin(i + variant) * 2, v - b - Math.cos(i + variant) * 2);
              y += Math.max(0, 1 - d / (5 + hash(i, variant, 22) * 3)) * (15 + hash(i, variant, 8) * 14);
            }
            return y;
          }
          if (family === 4) {
            const side = Math.abs(u);
            return wave + Math.max(0, side - 18) * 1.3 + Math.max(0, Math.abs(v) - 30) * 0.6;
          }
          const channel = Math.abs(u - Math.sin(v * 0.12 + variant) * 7), bridge = Math.abs(v + 4);
          return wave + (bridge < 3.2 ? 0 : -6 + 7 * Math.min(1, channel / 6));
        }
        function vertexHeight(s, x, z) {
          const pit = typeof s === "number" ? s : s.pit, key = pit + ":" + x + ":" + z;
          if (!heightCache.has(key)) heightCache.set(key, rawHeight(pit, x, z));
          return heightCache.get(key);
        }
        function surface(s, x, z) {
          const ix = Math.floor(x / 3) * 3, iz = Math.floor(z / 3) * 3, tx = (x - ix) / 3, tz = (z - iz) / 3, a = vertexHeight(s, ix, iz), b = vertexHeight(s, ix + 3, iz), c = vertexHeight(s, ix + 3, iz + 3), d = vertexHeight(s, ix, iz + 3);
          return tx >= tz ? a + (b - a) * tx + (c - b) * tz : a + (c - d) * tx + (d - a) * tz;
        }
        function obstacle(s, x, z) {
          return s.pit % 6 === 4 && [[-10, 8], [12, 17], [-12, 25], [14, -14], [-15, -18]].some(([a, b]) => Math.hypot(x - a, z - b) < 2.55);
        }
        function canMine(s, x, z) {
          if (!Number.isInteger(x) || !Number.isInteger(z) || !remaining(s, x, z)) return false;
          const cx = (x + 0.5) * 3, cz = (z + 0.5) * 3, base = surface(s, s.position.x, s.position.z), target = surface(s, cx, cz);
          if (Math.hypot(cx - s.position.x, cz - s.position.z, target - base) > rules.mineReach) return false;
          for (let i = 1; i < 12; i++) {
            const t = i / 12, px = s.position.x + (cx - s.position.x) * t, pz = s.position.z + (cz - s.position.z) * t, ray = base + 2.6 + (target + 0.3 - base - 2.6) * t;
            if (surface(s, px, pz) > ray + 0.1 || obstacle(s, px, pz) && ray < 13) return false;
          }
          return true;
        }
        function create() {
          return { serial: 0, miningSeed: Math.floor(Math.random() * 1e6), damage: {}, lastStrike: null, whipLeft: 0, whipCount: 0, blockedYield: 0, pile: [], cart: [], fuel: 0, mined: 0, totalDonations: 0, donations: 0, patronGifts: {}, raveLeft: 0, raves: 0, time: 0, paused: false, pit: 0, revision: 0, transition: 0, position: { x: 0, z: -5 }, yaw: 0, extracted: {}, notice: "\uAD11\uB9E5 \uD074\uB9AD" };
        }
        const seamCache = /* @__PURE__ */ new Map();
        function seams(s) {
          const cacheKey = s.pit + ":" + s.miningSeed;
          if (seamCache.has(cacheKey)) return seamCache.get(cacheKey);
          const d = site(s), cells = [], map = /* @__PURE__ */ new Map();
          for (let z = -8; z <= 8; z++) for (let x = -8; x <= 8; x++) {
            if (obstacle(s, (x + 0.5) * 3, (z + 0.5) * 3)) continue;
            const corners = [vertexHeight(s, x * 3, z * 3), vertexHeight(s, (x + 1) * 3, z * 3), vertexHeight(s, x * 3, (z + 1) * 3), vertexHeight(s, (x + 1) * 3, (z + 1) * 3)];
            if (Math.max(...corners) - Math.min(...corners) > 3.8) continue;
            const safe = Math.abs(x) <= 1 && z >= -1 && z <= 1 || s.pit % 6 === 5 && z === -2 && x >= 0 && x <= 2;
            if (!safe && hash(x, z, s.pit + 1) > d.density) continue;
            const roll = hash(x, z, s.miningSeed + s.pit * 37), tier = roll < 0.25 ? 0 : roll < 0.75 ? 1 : 2;
            cells.push({ x, z, tier, weight: [5, 12, 25][tier], yield: 1 });
          }
          const weights = cells.reduce((sum, c) => sum + c.weight, 0);
          for (const c of cells) c.yield = Math.min(40, Math.max(1, Math.floor(d.reserve * c.weight / weights)));
          let delta = d.reserve - cells.reduce((sum, c) => sum + c.yield, 0);
          while (delta !== 0) {
            let moved = false;
            for (const c of cells) {
              if (delta > 0 && c.yield < 40) {
                c.yield++;
                delta--;
                moved = true;
              } else if (delta < 0 && c.yield > 1) {
                c.yield--;
                delta++;
                moved = true;
              }
              if (!delta) break;
            }
            if (!moved) throw Error("Deposit reserve cannot fit cells: " + d.id);
          }
          for (const c of cells) {
            const jitter = 0.85 + hash(c.x + 19, c.z, s.miningSeed + s.pit * 37 + 91) * 0.3;
            c.required = Math.max(2, Math.round(c.yield / (3 * (1.6 / d.pressure) ** 2) * Catalog.referenceClicksPerSecond * jitter));
            map.set(c.x + ":" + c.z, c);
          }
          if (seamCache.size > 100) seamCache.clear();
          seamCache.set(cacheKey, map);
          return map;
        }
        function deplete(s, elapsed) {
          if (!Number.isFinite(elapsed) || elapsed < Catalog.endgame.start) return;
          s.drought = Math.max(elapsed, s.drought || 0);
          const limit = Math.floor(rules.storageCapacity * Catalog.capacity(s.drought));
          if (s.cart.length > limit) s.cart.length = limit;
          if (s.pile.length > limit - s.cart.length) s.pile.length = limit - s.cart.length;
          if (s.drought >= Catalog.endgame.dry) {
            s.blockedYield = 0;
            s.notice = "\uC720\uD669 \uACE0\uAC08";
          }
        }
        function remaining(s, x, z) {
          if (s.drought && (s.drought >= Catalog.endgame.dry || hash(x + 31, z + 29, s.pit + 193) >= Catalog.fraction(s.drought))) return 0;
          const c = seams(s).get(x + ":" + z);
          return c ? Math.max(0, c.yield - (s.extracted[s.pit + ":" + x + ":" + z] || 0)) : 0;
        }
        function oreInfo(s, x, z) {
          const key = s.pit + ":" + x + ":" + z, c = seams(s).get(x + ":" + z);
          return { key, tier: c?.tier || 0, label: ["\uBB34\uB978 \uAD11\uB9E5", "\uB2E8\uB2E8\uD55C \uAD11\uB9E5", "\uCD08\uACBD\uC9C8 \uAD11\uB9E5"][c?.tier || 0], required: c?.required || 2, yield: c?.yield || 0, hits: s.damage[key] || 0 };
        }
        function siteRemaining(s) {
          let total = 0;
          for (const c of seams(s).values()) total += remaining(s, c.x, c.z);
          return total;
        }
        function assign(s, pit, revision = s.revision + 1) {
          if (!Number.isInteger(pit) || pit < 0 || pit >= sites.length) return false;
          if (revision <= s.revision) return false;
          s.pit = pit;
          s.revision = revision;
          s.position = { x: 0, z: -5 };
          s.yaw = pit % 6 === 5 ? 0.65 : 0;
          s.transition = 2.6;
          s.notice = "\uC0C1\uCE35 \uBC30\uCE58 \uBA85\uB839 \xB7 \uB9E4\uC7A5\uC9C0 " + (pit + 1) + " \xB7 " + sites[pit].name + "\uB85C \uAC15\uC81C \uC774\uB3D9";
          return true;
        }
        function startRave(s) {
          s.raveLeft = rules.raveSeconds;
          s.raves++;
          s.notice = "\uCF8C\uB77D\uB300\uAC01\uC131\uC6B4\uB3D9(\u5FEB\u6A02\u5927\u89BA\u9192\u904B\u52D5) \xB7 \uB178\uB3D9\uACFC \uACF5\uAE09 \uC911\uB2E8";
        }
        function act(s, type, data = {}) {
          if (type === "pause") {
            s.paused = !s.paused;
            return true;
          }
          if (s.paused || s.transition > 0) return false;
          if (type === "mine") {
            if (s.raveLeft) return false;
            const { x, z } = data;
            if (!canMine(s, x, z)) {
              s.notice = "\uAD11\uB9E5\uC5D0 \uC811\uADFC";
              return false;
            }
            const info = oreInfo(s, x, z), key = info.key, free = rules.storageCapacity - s.pile.length - s.cart.length;
            if (free < info.yield) {
              s.blockedYield = info.yield;
              s.notice = "\uC720\uD669 \uBCF4\uAD00 \uACF5\uAC04 \uBD80\uC871";
              return false;
            }
            s.blockedYield = 0;
            const hits = Math.min(info.required, info.hits + (s.whipLeft > 0 ? rules.whipPower : 1)), broken = hits >= info.required;
            s.damage[key] = hits;
            s.lastStrike = { ...info, hits, broken, amount: broken ? info.yield : 0 };
            if (!broken) {
              s.notice = info.label + " \xB7 " + hits + " / " + info.required;
              return true;
            }
            s.extracted[key] = info.yield;
            for (let i = 0; i < info.yield; i++) s.pile.push({ id: "ore" + ++s.serial, pit: s.pit });
            s.mined += info.yield;
            s.notice = "\uAD11\uB9E5 \uD30C\uC1C4 \xB7 \uC720\uD669 +" + info.yield;
          } else if (type === "load") {
            if (s.raveLeft || s.cart.length >= rules.cartCapacity) return false;
            const i = s.pile.findIndex((n) => n.id === data.id);
            if (i < 0) return false;
            s.cart.push(s.pile.splice(i, 1)[0]);
            s.notice = "\uBD09\uD5CC\uD568 \uC801\uC7AC " + s.cart.length + " / " + rules.cartCapacity;
          } else if (type === "unload") {
            if (s.raveLeft) return false;
            const i = s.cart.findIndex((n) => n.id === data.id);
            if (i < 0) return false;
            s.pile.push(s.cart.splice(i, 1)[0]);
          } else if (type === "dispatch") {
            if (s.raveLeft || !s.cart.length) return false;
            s.fuel += s.cart.length;
            s.notice = "\uBD09\uD5CC \xB7 \uC720\uD669 " + s.cart.length + " \uACF5\uAE09";
            s.cart = [];
          } else if (type === "capture") {
            const id = data.starId;
            if (s.raveLeft || !patrons.some((p) => p.id === id) || s.patronGifts[id] !== void 0 || s.pile.length < rules.portraitCost) return false;
            s.pile.splice(-rules.portraitCost);
            s.totalDonations += rules.portraitCost;
            s.patronGifts[id] = rules.portraitCost;
            s.donations++;
            s.notice = "\uCD08\uC0C1\uD654 \uBD09\uC548 \xB7 " + s.donations + " / " + patrons.length;
          } else if (type === "replay") {
            if (!s.raves || s.raveLeft || !patrons.some((p) => p.id === data.starId)) return false;
            startRave(s);
          } else if (type === "donate") {
            const amount = giftDue(s);
            if (s.raves || s.raveLeft || !patrons.every((p) => s.patronGifts[p.id] !== void 0) || s.pile.length < amount) return false;
            s.pile.splice(-amount);
            s.totalDonations += amount;
            for (const p of patrons) s.patronGifts[p.id] = rules.patronTarget;
            startRave(s);
          } else return false;
          return true;
        }
        function whip(s, count = 1) {
          s.whipCount = (s.whipCount || 0) + count;
          if (s.paused || s.raveLeft || s.transition) return false;
          s.whipLeft = rules.whipSeconds;
          s.notice = "\uC0C1\uCE35 \uCC44\uCC0D\uC9C8 \xB7 \uD30C\uC1C4 \xD72";
          return true;
        }
        function walk(s, forward, strafe, turn, dt) {
          if (s.paused || s.transition > 0 || s.raveLeft) return;
          dt = Math.max(0, Math.min(0.1, dt));
          s.yaw += turn * dt * 1.7;
          const length = Math.max(1, Math.hypot(forward, strafe)), speed = dt * 7 / length;
          const nx = Math.max(-23, Math.min(23, s.position.x + (Math.sin(s.yaw) * forward + Math.cos(s.yaw) * strafe) * speed)), nz = Math.max(-23, Math.min(23, s.position.z + (Math.cos(s.yaw) * forward - Math.sin(s.yaw) * strafe) * speed));
          if (!obstacle(s, nx, s.position.z) && Math.abs(surface(s, nx, s.position.z) - surface(s, s.position.x, s.position.z)) <= 1.5) s.position.x = nx;
          if (!obstacle(s, s.position.x, nz) && Math.abs(surface(s, s.position.x, nz) - surface(s, s.position.x, s.position.z)) <= 1.5) s.position.z = nz;
        }
        function tick(s, dt) {
          if (s.paused) return;
          dt = Math.max(0, Math.min(0.25, dt));
          s.time += dt;
          s.whipLeft = Math.max(0, (s.whipLeft || 0) - dt);
          s.transition = Math.max(0, s.transition - dt);
          if (s.raveLeft > 0) {
            s.raveLeft = Math.max(0, s.raveLeft - dt);
            if (!s.raveLeft) {
              s.notice = "\uCF8C\uB77D\uB300\uAC01\uC131\uC6B4\uB3D9 \uC885\uB8CC \xB7 \uB2E4\uC2DC \uCC44\uAD74\uC7A5\uC73C\uB85C";
            }
          }
        }
        const api = { deplete, rules, patrons, giftDue, themes, sites, site, siteRemaining, hash, oreInfo, surface, vertexHeight, canMine, create, remaining, assign, act, whip, walk, tick };
        if (typeof module !== "undefined") module.exports = api;
        else root.HellModel = api;
      })(typeof window === "undefined" ? globalThis : window);
    }
  });

  // ../hr-lab/model.js
  var require_model2 = __commonJS({
    "../hr-lab/model.js"(exports, module) {
      (function(root) {
        "use strict";
        const Catalog = typeof module !== "undefined" ? require_deposits() : root.DepositCatalog;
        const CONFIG = Object.freeze({ groundScale: 3, approvalSeconds: 10, initialSulfur: 50, miningRate: 3, depositReserve: 1200, basicSeconds: 2, basicChance: 0.08, basicFuel: 1, basicCapacity: 6, plusSeconds: 30, plusFuel: 3, plusCapacity: 8, supplyPacket: 3, whipStress: 6, liteThreshold: 90, liteCooldownRecovery: 24, whipSeconds: 3, whipMultiplier: 2.5, liteRecovery: 9, liteStopSeconds: 4, automationSeconds: 2, automationOverhead: 0.2 });
        const PLANS = Object.freeze({ "basic_seat": { "title": "\uC804\uB3C4\uD300 \uC99D\uC124", "label": "\uC804\uB3C4\uD300 \uC99D\uC124", "category": "\uC870\uC9C1", "description": "BASIC \uC790\uB9AC +2 \xB7 \uBE48\uC790\uB9AC \uD074\uB9AD\uC73C\uB85C \uC2E0\uB3C4 \uBC30\uCE58\uAC00 \uAC00\uB2A5\uD574\uC9D1\uB2C8\uB2E4.", "risk": "\uC2E0\uB3C4\uB97C \uBC30\uCE58\uD558\uBA74 \uC720\uD669\uC744 \uC18C\uBE44\uD569\uB2C8\uB2E4.", "base": 8, "step": 0, "max": 1 }, "large_team": { "title": "\uB300\uD615 \uC804\uB3C4\uD300", "label": "\uB300\uD615 \uC804\uB3C4\uD300", "category": "\uC870\uC9C1", "description": "\uC2E0\uB3C4\uB97C \uBC30\uCE58\uD560 BASIC \uC790\uB9AC\uAC00 4\uAC1C \uB298\uC5B4\uB0A9\uB2C8\uB2E4.", "risk": "\uC2E0\uB3C4\uB97C \uBC30\uCE58\uD558\uBA74 \uC720\uD669\uC744 \uC18C\uBE44\uD569\uB2C8\uB2E4.", "base": 22, "step": 0, "max": 1, "requires": "basic_seat" }, "elite_team": { "title": "\uC815\uC608 \uC804\uB3C4\uD300", "label": "\uC815\uC608 \uC804\uB3C4\uD300", "category": "\uC870\uC9C1", "description": "BASIC\uC774 \uBCF4\uB0B8 \uBA54\uC77C\uB85C \uC2E0\uB3C4\uB97C \uC601\uC785\uD560 \uD655\uB960\uC774 10%p \uC624\uB985\uB2C8\uB2E4.", "risk": "\uBA54\uC77C\uB2F9 \uC720\uD669 +15%", "base": 22, "step": 0, "max": 1, "requires": "basic_seat" }, "branch": { "title": "\uC9C0\uBD80 \uC124\uB9BD", "label": "\uC9C0\uBD80 \uC124\uB9BD", "category": "\uC870\uC9C1", "description": "\uC2E0\uB3C4\uB97C \uBC30\uCE58\uD560 BASIC \uC790\uB9AC\uAC00 8\uAC1C \uB298\uC5B4\uB0A9\uB2C8\uB2E4.", "risk": "\uC2E0\uB3C4\uB97C \uBC30\uCE58\uD558\uBA74 \uC720\uD669\uC744 \uC18C\uBE44\uD569\uB2C8\uB2E4.", "base": 55, "step": 0, "max": 1, "requires": "large_team" }, "academy": { "title": "\uC804\uB3C4 \uAD50\uC721\uC6D0", "label": "\uC804\uB3C4 \uAD50\uC721\uC6D0", "category": "\uC870\uC9C1", "description": "BASIC \uAC1C\uBCC4 \uAD50\uC721 \xB7 \uC601\uC785 +15%p", "risk": "\uAD50\uC721 1\uBA85\uB2F9 \uC720\uD669 12", "base": 38, "step": 0, "max": 1, "requires": "elite_team" }, "plus_seat": { "title": "\uAE30\uD68D\uC2E4 \uC2E0\uC124", "label": "\uAE30\uD68D\uC2E4 \uC2E0\uC124", "category": "\uAE30\uD68D", "description": "\uAE30\uD68D\uC548\uC744 \uC791\uC131\uD560 PLUS \uC790\uB9AC\uAC00 1\uAC1C \uB298\uC5B4\uB0A9\uB2C8\uB2E4.", "risk": "\uC2E0\uB3C4\uB97C \uBC30\uCE58\uD558\uBA74 \uC720\uD669\uC744 \uC18C\uBE44\uD569\uB2C8\uB2E4.", "base": 12, "step": 0, "max": 1 }, "joint": { "title": "\uACF5\uB3D9 \uAE30\uD68D", "label": "\uACF5\uB3D9 \uAE30\uD68D", "category": "\uAE30\uD68D", "description": "PLUS\uB4E4\uC774 \uD55C \uAE30\uD68D\uC548 \uACF5\uB3D9 \uC791\uC131", "risk": "\uCC38\uC5EC\uC790\uBCC4 \uC720\uD669 \uC18C\uBE44", "base": 24, "step": 0, "max": 1, "requires": "plus_seat" }, "specialist": { "title": "\uC804\uBB38 \uAE30\uD68D\uC2E4", "label": "\uC804\uBB38 \uAE30\uD68D\uC2E4", "category": "\uAE30\uD68D", "description": "\uAE30\uD68D \uACC4\uC5F4 \uC9C0\uC815", "risk": "\uD574\uB2F9 \uACC4\uC5F4 \uD6C4\uBCF4 \uC18C\uC9C4 \uC2DC \uC804\uCCB4 \uAE30\uD68D", "base": 24, "step": 0, "max": 1, "requires": "plus_seat" }, "major": { "title": "\uB300\uD615 \uC0AC\uC5C5", "label": "\uB300\uD615 \uC0AC\uC5C5", "category": "\uAE30\uD68D", "description": "BASIC +4 \xB7 PLUS +2 \uC790\uB9AC", "risk": "\uC2E0\uB3C4\uB97C \uBC30\uCE58\uD558\uBA74 \uC720\uD669\uC744 \uC18C\uBE44\uD569\uB2C8\uB2E4.", "base": 65, "step": 0, "max": 1, "requires": "joint" }, "choice": { "title": "\uD6C4\uC18D \uAE30\uD68D", "label": "\uD6C4\uC18D \uAE30\uD68D", "category": "\uAE30\uD68D", "description": "\uD574\uAE08\uB41C \uD6C4\uC18D \uC2A4\uD0AC\uC744 \uC6B0\uC120 \uAE30\uD68D", "risk": "\uC791\uC131 \uC720\uD669 3 \u2192 4", "base": 40, "step": 0, "max": 1, "requires": "specialist" }, "persuasion": { "title": "\uC124\uB4DD\uB825 \uAC15\uD654", "label": "\uC124\uB4DD\uB825 \uAC15\uD654", "category": "\uC124\uB4DD", "description": "BASIC\uC774 \uBCF4\uB0B8 \uBA54\uC77C\uB85C \uC2E0\uB3C4\uB97C \uC601\uC785\uD560 \uD655\uB960\uC774 10%p \uC624\uB985\uB2C8\uB2E4.", "risk": "\uCD94\uAC00 \uC18C\uBE44 \uC5C6\uC74C", "base": 10, "step": 0, "max": 1 }, "mass": { "title": "\uB300\uC911 \uC124\uAD50", "label": "\uB300\uC911 \uC124\uAD50", "category": "\uC124\uB4DD", "description": "\uC601\uC785 \uC131\uACF5 \uC2DC 30% \uD655\uB960\uB85C 3\uBA85", "risk": "\uBA54\uC77C\uB2F9 \uC720\uD669 +25%", "base": 24, "step": 0, "max": 1, "requires": "persuasion" }, "personal": { "title": "\uB9DE\uCDA4 \uC124\uAD50", "label": "\uB9DE\uCDA4 \uC124\uAD50", "category": "\uC124\uB4DD", "description": "BASIC\uC774 \uBCF4\uB0B8 \uBA54\uC77C\uB85C \uC2E0\uB3C4\uB97C \uC601\uC785\uD560 \uD655\uB960\uC774 20%p \uC624\uB985\uB2C8\uB2E4.", "risk": "\uBA54\uC77C\uB2F9 \uC720\uD669 +25%", "base": 24, "step": 0, "max": 1, "requires": "persuasion" }, "conversion": { "title": "\uC9D1\uB2E8 \uC785\uAD50", "label": "\uC9D1\uB2E8 \uC785\uAD50", "category": "\uC124\uB4DD", "description": "\uC601\uC785 \uC131\uACF5 \uC2DC 10% \uD655\uB960\uB85C 8\uBA85", "risk": "\uBA54\uC77C\uB2F9 \uC720\uD669 +25%", "base": 48, "step": 0, "max": 1, "requires": "mass" }, "followup": { "title": "\uD6C4\uC18D \uC0C1\uB2F4", "label": "\uD6C4\uC18D \uC0C1\uB2F4", "category": "\uC124\uB4DD", "description": "\uC2E4\uD328 \uC2DC \uC790\uB3D9 \uC7AC\uC2DC\uB3C4 1\uD68C", "risk": "\uC7AC\uC2DC\uB3C4 \uC720\uD669 1", "base": 38, "step": 0, "max": 1, "requires": "personal" }, "auto_supply": { "title": "\uC790\uB3D9 \uBCF4\uAE09\uB9DD", "label": "\uC790\uB3D9 \uBCF4\uAE09\uB9DD", "category": "\uBCF4\uAE09", "description": "\uC720\uD669\uC774 \uBD80\uC871\uD55C BASIC\xB7PLUS 1\uBA85\uC5D0\uAC8C \uC790\uB3D9 \uBCF4\uAE09", "risk": "\uC6B4\uC1A1 \uBE44\uC6A9 +20%", "base": 16, "step": 0, "max": 1 }, "wide": { "title": "\uAD11\uC5ED \uBCF4\uAE09", "label": "\uAD11\uC5ED \uBCF4\uAE09", "category": "\uBCF4\uAE09", "description": "\uC720\uD669\uC774 \uBD80\uC871\uD55C BASIC\xB7PLUS \uCD5C\uB300 3\uBA85\uC5D0\uAC8C \uC790\uB3D9 \uBCF4\uAE09", "risk": "\uC6B4\uC1A1 \uBE44\uC6A9 +30%", "base": 30, "step": 0, "max": 1, "requires": "auto_supply" }, "precise": { "title": "\uC815\uBC00 \uBCF4\uAE09", "label": "\uC815\uBC00 \uBCF4\uAE09", "category": "\uBCF4\uAE09", "description": "BASIC\xB7PLUS\uAC00 \uB2E4\uC74C \uC5C5\uBB34\uC5D0 \uC4F8 \uC720\uD669 \uC911 \uBAA8\uC790\uB780 \uB9CC\uD07C\uB9CC \uBCF4\uB0C5\uB2C8\uB2E4.", "risk": "\uC790\uB3D9 \uBCF4\uAE09 \uC2DC \uC720\uD669 \uCD94\uAC00 \uC18C\uBAA8\uAC00 5%\uB85C \uC904\uC5B4\uB4ED\uB2C8\uB2E4.", "base": 30, "step": 0, "max": 1, "requires": "auto_supply" }, "central": { "title": "\uC911\uC559 \uBC30\uAE09\uC18C", "label": "\uC911\uC559 \uBC30\uAE09\uC18C", "category": "\uBCF4\uAE09", "description": "\uC720\uD669\uC774 \uBD80\uC871\uD55C \uBAA8\uB4E0 BASIC\xB7PLUS\uC5D0\uAC8C \uC790\uB3D9 \uBCF4\uAE09", "risk": "\uC6B4\uC1A1 \uBE44\uC6A9 +40%", "base": 60, "step": 0, "max": 1, "requires": "wide" }, "scheduled": { "title": "\uC608\uC57D \uBCF4\uAE09", "label": "\uC608\uC57D \uBCF4\uAE09", "category": "\uBCF4\uAE09", "description": "BASIC\uACFC PLUS \uC911 \uBA3C\uC800 \uC720\uD669\uC744 \uBC1B\uC744 \uD300\uACFC \uD55C \uBC88\uC5D0 \uBCF4\uB0BC \uC591\uC744 \uC815\uD569\uB2C8\uB2E4.", "risk": "\uCC3D\uACE0 \uBD80\uC871 \uC2DC \uD6C4\uC21C\uC704 \uB300\uAE30", "base": 45, "step": 0, "max": 1, "requires": "precise" }, "mining": { "title": "\uCC44\uAD74 \uC7A5\uBE44 \uAC1C\uC120", "label": "\uCC44\uAD74 \uC7A5\uBE44 \uAC1C\uC120", "category": "\uCC44\uAD74", "description": "LITE\uAC00 \uCE90\uB294 \uC720\uD669\uC774 25% \uB298\uC5B4\uB0A9\uB2C8\uB2E4.", "risk": "\uD074\uB9AD \uBD80\uB2F4 +1", "base": 12, "step": 0, "max": 1 }, "output": { "title": "\uACE0\uCD9C\uB825 \uC7A5\uBE44", "label": "\uACE0\uCD9C\uB825 \uC7A5\uBE44", "category": "\uCC44\uAD74", "description": "\uCC44\uAD74\uB7C9 \uCD94\uAC00 +50%", "risk": "\uD074\uB9AD \uBD80\uB2F4 +3", "base": 28, "step": 0, "max": 1, "requires": "mining" }, "cooling": { "title": "\uB0C9\uAC01 \uC7A5\uBE44", "label": "\uB0C9\uAC01 \uC7A5\uBE44", "category": "\uCC44\uAD74", "description": "LITE\uC758 \uBD80\uB2F4 \uAC8C\uC774\uC9C0\uAC00 60% \uB354 \uBE68\uB9AC \uB0B4\uB824\uAC11\uB2C8\uB2E4.", "risk": "\uCD94\uAC00 \uC18C\uBE44 \uC5C6\uC74C", "base": 28, "step": 0, "max": 1, "requires": "mining" }, "overdrive": { "title": "\uD55C\uACC4 \uAC00\uB3D9", "label": "\uD55C\uACC4 \uAC00\uB3D9", "category": "\uCC44\uAD74", "description": "\uD074\uB9AD \uAC00\uC18D 2.5\uBC30 \u2192 4\uBC30", "risk": "\uD074\uB9AD \uBD80\uB2F4 +5", "base": 48, "step": 0, "max": 1, "requires": "output" }, "cutoff": { "title": "\uC548\uC804 \uCC28\uB2E8", "label": "\uC548\uC804 \uCC28\uB2E8", "category": "\uCC44\uAD74", "description": "\uC784\uACC4\uC810 \uC9C1\uC804 \uAC00\uC18D \uCC28\uB2E8", "risk": "\uBD80\uB2F4 45 \uC774\uD558\uC5D0\uC11C \uAC00\uC18D \uC7AC\uAC1C", "base": 42, "step": 0, "max": 1, "requires": "cooling" } });
        const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), get = (s, id) => s.nodes.find((n) => n.id === id), manager = (s, g) => get(s, "m" + g);
        function random(s) {
          s.seed = 1664525 * s.seed + 1013904223 >>> 0;
          return s.seed / 4294967296;
        }
        function emit(s, type, n, extra = {}) {
          s.events.push({ serial: ++s.eventSerial, time: s.time, type, id: n.id, group: n.group, ...extra });
          if (s.events.length > 180) s.events.shift();
        }
        function capacity(n) {
          return n.kind === "field" ? CONFIG.basicCapacity : CONFIG.plusCapacity;
        }
        function worker(s, g, kind, occupied = true) {
          const n = { id: "w" + s.serial++, kind, group: g, occupied, person: occupied ? { id: "initial-" + s.serial, name: "\uC2E0\uB3C4 " + s.serial } : null, energy: 0, trained: false, progress: 0, ready: false, proposal: null };
          s.nodes.push(n);
          return n;
        }
        function create(seed = 613) {
          const s = { time: 0, seed, serial: 0, personSerial: 0, proposalSerial: 0, eventSerial: 0, events: [], bots: true, nodes: [{ id: "crown", kind: "crown", group: -1 }], deposits: Catalog.sites.map((site) => {
            const i = site.index, a = i < 5 ? i * Math.PI * 2 / 5 + 0.35 : (i - 5) * 2.399963 + 0.9, r = i < 5 ? 1080 : 1728 + i * 185 % 918;
            return { ...site, x: Math.cos(a) * r * CONFIG.groundScale, z: Math.sin(a) * r * CONFIG.groundScale, amount: site.reserve, max: site.reserve };
          }) };
          for (let g = 0; g < 5; g++) {
            const m = { id: "m" + g, kind: "manager", group: g, score: 0, energy: CONFIG.initialSulfur, flow: 0, recruits: [], recruitedTotal: 0, mails: 0, approved: 0, approvalUntil: 0, upgrades: Object.fromEntries(Object.keys(PLANS).map((k) => [k, 0])), revealedPlans: [], lastReturned: null, deferredPlans: [], planningCategory: "all", supplyPriority: "field", supplyAmount: 3, nextProposalAt: 0, nextBot: 1 + g * 0.2, nextAuto: 0, nextRelocate: 15 + g * 5, offset: { x: 0, z: 0 } };
            s.nodes.push(m);
            for (const [kind, count, fuel] of [["office", 3, 3], ["field", 6, 2]]) for (let i = 0; i < count; i++) {
              const n = worker(s, g, kind);
              n.energy = fuel;
              m.energy -= fuel;
            }
            s.nodes.push({ id: "l" + g, kind: "hell", group: g, pit: "pit" + g, stress: 0, boost: 0, stopped: 0 });
          }
          return s;
        }
        function planInfo(s, g, key) {
          const def = PLANS[key], m = manager(s, g);
          if (!def || !m) return null;
          const level = m.upgrades[key], locked = !!def.requires && !m.upgrades[def.requires];
          let description = def.description, risk = def.risk;
          if (["auto_supply", "wide", "central"].includes(key)) {
            const a = packetSize(s, "field", g), b = packetSize(s, "office", g);
            const amount = a === b ? "\uD55C \uBA85\uB2F9 \uCD5C\uB300 " + a + "\uAC1C" : "BASIC \uCD5C\uB300 " + a + "\uAC1C \xB7 PLUS \uCD5C\uB300 " + b + "\uAC1C";
            const who = key === "central" ? "\uBAA8\uB450" : key === "wide" ? "\uCD5C\uB300 3\uBA85" : "1\uBA85";
            const order = m.upgrades.scheduled ? (m.supplyPriority === "office" ? "PLUS" : "BASIC") + " \uC6B0\uC120" : "\uC794\uB7C9 \uBE44\uC728\uC774 \uB0AE\uC740 \uC21C";
            description = CONFIG.automationSeconds + "\uCD08\uB9C8\uB2E4 \uB0B4 BASIC\xB7PLUS \uC911 " + (key === "auto_supply" && !m.upgrades.scheduled ? "\uC720\uD669\uC774 \uAC00\uC7A5 \uBD80\uC871\uD55C 1\uBA85" : who) + "\uC5D0\uAC8C \uB0B4 \uC720\uD669\uC744 \uBCF4\uB0C5\uB2C8\uB2E4.";
            if (key !== "auto_supply" || m.upgrades.scheduled) description += " (" + order + ")";
            risk = (m.upgrades.precise ? "\uB2E4\uC74C \uC5C5\uBB34\uC5D0 \uD544\uC694\uD55C \uB9CC\uD07C\uB9CC" : amount) + " \xB7 \uC790\uB3D9 \uBCF4\uAE09 \uC2DC \uC720\uD669 " + (m.upgrades.precise ? 5 : key === "central" ? 40 : key === "wide" ? 30 : 20) + "% \uCD94\uAC00 \uC18C\uBAA8";
          }
          return { ...def, description, risk, key, level, locked, cost: def.base + level * def.step, available: !locked && level < def.max };
        }
        function queuedPlans(s, g) {
          return [...s.nodes.filter((n) => n.group === g && n.ready && n.proposal), ...manager(s, g).deferredPlans || []];
        }
        function proposalSource(s, g, id, proposalId) {
          return queuedPlans(s, g).find((n) => n.id === id && n.proposal.id === proposalId);
        }
        function finishProposal(s, g, n) {
          const m = manager(s, g);
          if (n.deferred) m.deferredPlans = m.deferredPlans.filter((v) => v.proposal.id !== n.proposal.id);
          else {
            n.ready = false;
            n.proposal = null;
            n.progress = 0;
          }
        }
        function hold(s, id, proposalId, group = 0) {
          const n = proposalSource(s, group, id, proposalId), m = manager(s, group);
          if (!n || n.deferred) return false;
          m.deferredPlans ??= [];
          m.deferredPlans.push({ id: n.id, group, kind: "office", ready: true, deferred: true, proposal: { ...n.proposal, choices: [...n.proposal.choices], heldAt: s.time } });
          emit(s, "deferred", n);
          finishProposal(s, group, n);
          return true;
        }
        function makeProposal(s, n) {
          const m = manager(s, n.group);
          let all = Object.keys(PLANS).filter((k) => planInfo(s, n.group, k).available && !queuedPlans(s, n.group).some((v) => v.proposal.choices.includes(k)));
          if (m.upgrades.specialist && m.planningCategory !== "all") {
            const filtered = all.filter((k) => PLANS[k].category === m.planningCategory);
            if (filtered.length) all = filtered;
          }
          for (let i = all.length - 1; i > 0; i--) {
            const j = Math.floor(random(s) * (i + 1));
            [all[i], all[j]] = [all[j], all[i]];
          }
          if (m.upgrades.choice) all.sort((a, b) => Number(!!PLANS[b].requires) - Number(!!PLANS[a].requires));
          if (!m.approved && !(m.revealedPlans || []).includes("basic_seat") && all.includes("basic_seat")) {
            const i = all.indexOf("basic_seat");
            [all[0], all[i]] = [all[i], all[0]];
          }
          if (!all.length) return false;
          if (all.length > 1 && all[0] === m.lastReturned) all.push(all.shift());
          m.lastReturned = null;
          n.ready = true;
          n.proposal = { id: "plan" + ++s.proposalSerial, choices: all.slice(0, 1), createdAt: s.time };
          m.revealedPlans ??= [];
          if (!m.revealedPlans.includes(all[0])) m.revealedPlans.push(all[0]);
          m.nextProposalAt = s.time + (s.revival ? 3 : 10);
          emit(s, "ready", n);
          return true;
        }
        function chance(s, n) {
          const u = manager(s, n.group).upgrades;
          return Math.min(0.95, (s.revival ? REVIVAL.chance : CONFIG.basicChance) + u.persuasion * 0.1 + u.elite_team * 0.1 + u.personal * 0.2 + (n.trained ? 0.15 : 0));
        }
        function train(s, id, group = 0) {
          const n = get(s, id), m = manager(s, group);
          if (!n || n.group !== group || n.kind !== "field" || !n.occupied || n.trained || !m.upgrades.academy || m.energy < 12) return false;
          m.energy -= 12;
          n.trained = true;
          emit(s, "trained", n);
          return true;
        }
        function configure(s, key, value, group = 0) {
          const m = manager(s, group);
          if (key === "planningCategory" && m.upgrades.specialist && ["all", "\uC870\uC9C1", "\uAE30\uD68D", "\uC124\uB4DD", "\uBCF4\uAE09", "\uCC44\uAD74"].includes(value)) {
            m[key] = value;
            return true;
          }
          if (m.upgrades.scheduled && (key === "supplyPriority" && ["field", "office"].includes(value) || key === "supplyAmount" && [1, 2, 3].includes(value))) {
            m[key] = value;
            return true;
          }
          return false;
        }
        function packetSize(s, kind, group = 0) {
          return (s.revival && kind === "office" ? REVIVAL.officePacket : CONFIG.supplyPacket) + supportCount(manager(s, group));
        }
        function supply(s, id, group = 0, automatic = false) {
          const n = get(s, id), m = manager(s, group);
          if (!n || n.group !== group || !n.occupied || !["office", "field"].includes(n.kind)) return false;
          const u = m.upgrades, multiplier = automatic ? u.precise ? 1.05 : u.central ? 1.4 : u.wide ? 1.3 : 1.2 : 1, target = automatic && u.precise ? Math.min(capacity(n), fuelCost(s, n) * (1 - n.progress)) : capacity(n), packet = automatic && u.scheduled ? m.supplyAmount : packetSize(s, n.kind, group), amount = Math.min(packet, Math.max(0, target - n.energy), m.energy / multiplier);
          if (amount < 1e-6) return false;
          n.energy += amount;
          n.idle = 0;
          m.energy = Math.max(0, m.energy - amount * multiplier);
          emit(s, "supply", n, { amount, automatic });
          return true;
        }
        function supportCount(n) {
          return n.assistants?.length || 0;
        }
        function canStaff(n, group = 0) {
          return !!n && n.group === group && (["field", "office"].includes(n.kind) && !n.occupied || ["manager", "office"].includes(n.kind) && supportCount(n) < 4);
        }
        function bulkSupply(s, group = 0) {
          let count = 0;
          const targets = s.nodes.filter((n) => n.group === group && n.occupied && !n.ready && ["office", "field"].includes(n.kind)).sort((a, b) => a.energy / capacity(a) - b.energy / capacity(b));
          for (const n of targets) if (supply(s, n.id, group)) count++;
          return count;
        }
        function staff(s, id, personId, group = 0) {
          const n = get(s, id), m = manager(s, group);
          if (!canStaff(n, group)) return false;
          const i = m.recruits.findIndex((r) => r.id === personId);
          if (i < 0) return false;
          const person = m.recruits.splice(i, 1)[0];
          if (n.kind === "manager" || n.occupied) {
            n.assistants ??= [];
            n.assistants.push(person);
          } else {
            n.person = person;
            n.occupied = true;
            n.progress = 0;
            if (s.revival) {
              n.openedAt = s.time;
              supply(s, id, group);
              measureGrowth(s);
              if (!group) s.revival.notice = { text: (n.kind === "office" ? "\uAE30\uD68D\uC2E4" : "\uC804\uB3C4\uC2E4") + " \uAC1C\uC124 \xB7 \uBD80\uC11C +1", until: s.time + 1.5 };
            }
          }
          emit(s, "staff", n);
          return true;
        }
        function decide(s, id, proposalId, key, group = 0) {
          const m = manager(s, group), n = proposalSource(s, group, id, proposalId);
          if (!n) return false;
          if (key !== null) {
            if (m.approvalUntil > s.time + 1e-8) return false;
            if (!n.proposal.choices.includes(key)) return false;
            const plan = planInfo(s, group, key);
            if (!plan.available || m.energy + 1e-8 < plan.cost) return false;
            m.energy = Math.max(0, m.energy - plan.cost);
            m.upgrades[key]++;
            m.approved++;
            m.approvalUntil = s.time + CONFIG.approvalSeconds;
            m.score += 5;
            const seats = { basic_seat: [2, 0], large_team: [4, 0], branch: [8, 0], plus_seat: [0, 1], major: [4, 2] }[key];
            if (seats) {
              for (let i = 0; i < seats[0]; i++) worker(s, group, "field", false);
              for (let i = 0; i < seats[1]; i++) worker(s, group, "office", false);
            }
            emit(s, "approved", n, { key, amount: 5 });
          } else {
            m.lastReturned = n.proposal.choices[0];
            emit(s, "rejected", n);
          }
          finishProposal(s, group, n);
          return true;
        }
        function reactToWhip(s, n) {
          const u = manager(s, n.group).upgrades, load = CONFIG.whipStress + u.mining + u.output * 3 + u.overdrive * 5;
          if (u.cutoff && (n.safetyLock || n.stress + load >= CONFIG.liteThreshold)) {
            n.safetyLock = true;
            n.boost = 0;
            emit(s, "safety", n);
            return;
          }
          n.stress = clamp(n.stress + load, 0, 100);
          n.boost = CONFIG.whipSeconds;
          if (n.stress >= CONFIG.liteThreshold) {
            n.stopped = CONFIG.liteStopSeconds;
            n.boost = 0;
            emit(s, "stop", n);
          }
        }
        function click(s, id, group = 0) {
          const n = get(s, id);
          if (!n || n.group !== group) return false;
          if (n.kind === "hell") {
            if (n.stopped) return false;
            emit(s, "whip", n);
            reactToWhip(s, n);
            return true;
          }
          return supply(s, id, group);
        }
        function moveLite(s, id, pitId, group = 0) {
          const n = get(s, id), pit = s.deposits.find((p) => p.id === pitId);
          if (!n || n.kind !== "hell" || n.group !== group || !pit || pit.amount <= 0 || n.pit === pitId) return false;
          n.pit = pitId;
          emit(s, "relocate", n, { pitId });
          return true;
        }
        function duration(s, n) {
          const c = s.revival ? REVIVAL : null;
          const seconds = n.kind === "field" ? c ? c.fieldSeconds : CONFIG.basicSeconds : (s.train ? 7 : c ? c.officeSeconds : CONFIG.plusSeconds) / (1 + supportCount(n) * 0.2);
          return seconds / (n.group === 0 && s.revival?.until > s.time ? 2 : 1);
        }
        function fuelCost(s, n) {
          const u = manager(s, n.group).upgrades;
          return n.kind === "field" ? (s.revival ? REVIVAL.fieldFuel : CONFIG.basicFuel) * (1 + u.elite_team * 0.15 + (u.mass + u.personal + u.conversion) * 0.25) : ((s.revival ? REVIVAL.officeFuel : CONFIG.plusFuel) + u.choice) * (1 + supportCount(n) * 0.15);
        }
        function stats(s, group = 0) {
          const m = manager(s, group), workers = s.nodes.filter((n) => n.group === group && ["field", "office"].includes(n.kind));
          return { supply: m.flow, demand: (s.train && !group ? s.revival.management || 0 : 0) + workers.filter((n) => n.occupied).reduce((v, n) => v + fuelCost(s, n) / duration(s, n), 0), stored: workers.reduce((v, n) => v + n.energy, 0), empty: workers.filter((n) => !n.occupied).length, starved: workers.filter((n) => n.occupied && !n.ready && n.energy < 1e-4).length, pending: workers.filter((n) => n.ready).length };
        }
        const REVIVAL = Object.freeze({
          duration: 480,
          grace: 16,
          exchange: 4,
          openingInterval: 7,
          people: 6,
          cost: 36,
          seconds: 10,
          cooldown: 25,
          fieldSeconds: 1,
          officeSeconds: 9,
          chance: 0.055,
          fieldFuel: 0.3,
          officeFuel: 6,
          officePacket: 4,
          window: 45,
          lead: 12,
          limits: { outage: 40, deficit: 14, race: 8 }
        });
        function startRevival(s) {
          const r = s.revival = {
            until: 0,
            casts: 0,
            history: [],
            phase: "growth",
            peak: 9,
            failed: [],
            losses: 0,
            notice: null,
            clock: { outage: 0, deficit: 0, race: 0 },
            live: false,
            epoch: null,
            total: 0,
            deliveries: [],
            lastDelivery: 0,
            lead: 0,
            warning: null,
            collapse: null
          };
          for (let i = 0; i < 5; i++) Object.assign(manager(s, i), { opened: 0, nextBranch: REVIVAL.openingInterval });
          for (const n of s.nodes) if (n.occupied) {
            const m = manager(s, n.group), extra = n.kind === "office" ? 3 : 1;
            if (m.energy >= extra) {
              m.energy -= extra;
              n.energy += extra;
            }
          }
          for (let g = 0; g < 5; g++) {
            worker(s, g, "office", false);
            worker(s, g, "field", false);
            const m = manager(s, g);
            for (let i = 1; i <= 2; i++) m.recruits.push({ id: "start-" + g + "-" + i, name: "\uC2E0\uC785 " + i });
          }
          measureGrowth(s);
          return s;
        }
        function exchange(s) {
          return s.train ? 8 : REVIVAL.exchange;
        }
        function network(s) {
          s.train = true;
          manager(s, 0).energy += 54;
          return s;
        }
        function mirror(s, teams) {
          for (const [index, team] of teams.entries()) {
            const g = index + 1;
            if (!team || g > 4) continue;
            const lite = get(s, "l" + g);
            if (s.deposits[team.pit]) lite.pit = s.deposits[team.pit].id;
            for (const kind of ["office", "field"]) {
              const current = s.nodes.filter((n) => n.group === g && n.kind === kind);
              if (current.length === team[kind] && current.every((n) => n.occupied)) continue;
              const remove = new Set(current.slice(team[kind]));
              s.nodes = s.nodes.filter((n) => !remove.has(n));
              for (const n of current) n.occupied = true;
              for (let j = current.length; j < team[kind]; j++) worker(s, g, kind);
            }
          }
          measureGrowth(s);
        }
        function measureGrowth(s) {
          const r = s.revival, counts = [0, 0, 0, 0, 0];
          for (const n of s.nodes) if (n.occupied && (n.kind === "office" || n.kind === "field")) counts[n.group]++;
          for (let i = 0; i < 5; i++) {
            const m = manager(s, i);
            m.departments = counts[i];
          }
          r.peak = Math.max(r.peak, counts[0]);
          const last = r.history.at(-1);
          if (!last || counts.some((v, i) => v !== last.counts[i])) r.history.push({ time: s.time, counts });
          while (r.history.length > 1 && r.history[1].time <= s.time - REVIVAL.window) r.history.shift();
          const gains = counts.map((v, i) => Math.max(0, v - r.history[0].counts[i]));
          r.lead = gains[0] - gains.slice(1).reduce((a, b) => a + b, 0) / 4;
        }
        function revivalWait(s) {
          const r = s.revival;
          return r?.casts ? Math.max(0, Math.ceil(r.until + REVIVAL.cooldown - s.time)) : 0;
        }
        function revive(s) {
          const r = s.revival, m = manager(s, 0);
          if (!r || r.collapse || revivalWait(s) || m.recruits.length < REVIVAL.people || m.energy < REVIVAL.cost) return false;
          m.energy -= REVIVAL.cost;
          for (let i = 0; i < REVIVAL.people; i++) {
            const n = worker(s, 0, i < 4 ? "field" : "office", false);
            n.occupied = true;
            n.person = m.recruits.shift();
            n.energy = 5;
            n.openedAt = s.time;
            emit(s, "staff", n);
          }
          r.until = s.time + REVIVAL.seconds;
          r.casts++;
          r.refill = s.time;
          measureGrowth(s);
          emit(s, "revival", m);
          return true;
        }
        function receiveShipment(s, { epoch, total, connected, mine, assignment }) {
          const r = s.revival;
          if (!r || r.collapse || !epoch || !Number.isFinite(total)) return;
          if (r.epoch !== epoch) {
            r.epoch = epoch;
            r.total = total;
          }
          const pit = s.deposits[mine?.pit];
          if (connected && pit && mine.pit === assignment?.pit && mine.revision === assignment.revision && pit.id === get(s, "l0").pit) {
            if (r.live || total > r.total || mine.remaining === 0) pit.amount = mine.remaining;
          }
          if (s.drought >= Catalog.endgame.empty) {
            r.total = total;
            return;
          }
          const amount = (total - r.total) * exchange(s);
          if (amount <= 0) return;
          r.total = total;
          r.live = true;
          r.lastDelivery = s.time;
          r.deliveries.push({ amount, time: s.time });
          manager(s, 0).energy += amount;
        }
        function deplete(s, elapsed) {
          const { start, dry, empty } = Catalog.endgame;
          if (!Number.isFinite(elapsed) || elapsed < start) return;
          const prev = s.drought ?? start;
          s.drought = Math.max(prev, elapsed);
          const left = Catalog.fraction(s.drought), capacityLeft = Catalog.capacity(s.drought);
          const keep = prev >= empty ? 0 : Math.pow(Math.max(0, empty - s.drought) / (empty - prev), 2);
          for (const pit of s.deposits) pit.amount = Math.min(pit.amount, Math.ceil(pit.reserve * left));
          for (const n of s.nodes) {
            if (n.kind === "manager") n.energy = Math.min(n.energy * keep, capacityLeft * (s.drought >= dry ? 180 : Infinity));
            else if (n.occupied) n.energy = Math.min(n.energy, capacity(n) * capacityLeft);
          }
        }
        function closureDelay(s) {
          return s.train ? 23 : REVIVAL.grace;
        }
        function maintainDepartments(s, dt) {
          const r = s.revival, removed = /* @__PURE__ */ new Set(), empty = [0, 0, 0, 0, 0];
          for (const n of s.nodes) {
            if (s.train && n.group) continue;
            if (n.kind !== "office" && n.kind !== "field") continue;
            if (!n.occupied) {
              empty[n.group]++;
              continue;
            }
            if (n.ready && s.time - n.proposal.createdAt >= 12 && n.energy < 1e-4) hold(s, n.id, n.proposal.id, n.group);
            n.idle = n.energy < 1e-4 && !n.ready ? (n.idle || 0) + dt : 0;
            if (n.idle + 1e-7 < closureDelay(s)) continue;
            if (s.train && !n.group && n.kind === "field" && !s.nodes.some((v) => v !== n && !v.group && v.kind === "field" && v.occupied && !removed.has(v))) continue;
            removed.add(n);
            if (!n.group) {
              r.losses++;
              r.notice = { text: (n.kind === "office" ? "\uAE30\uD68D\uC2E4" : "\uC804\uB3C4\uC2E4") + " \uD3D0\uC1C4 \xB7 \uBD80\uC11C \u22121", until: s.time + 2 };
            }
          }
          if (removed.size) s.nodes = s.nodes.filter((n) => !removed.has(n));
          for (let g = 0; g < 5; g++) {
            const m = manager(s, g);
            if (s.train && g) continue;
            if (empty[g] >= 2 || s.time < m.nextBranch) continue;
            const missing = (kind2) => !s.nodes.some((n) => n.group === g && n.kind === kind2);
            m.opened++;
            const kind = missing("field") ? "field" : missing("office") ? "office" : m.opened % 3 ? "field" : "office";
            worker(s, g, kind, false);
            m.nextBranch = s.time + (s.train ? 4.5 : REVIVAL.openingInterval);
          }
        }
        const balance = Object.freeze({ growthStart: 180, earlyLead: 24, lateLead: 16, leadAt: 300, leadSeconds: 12, dominanceMin: 60, dominanceSeconds: 18, shortageSeconds: 24, overheadAt: 100, overheadRate: 95e-5 });
        function upkeep(count) {
          return balance.overheadRate * Math.max(0, count - balance.overheadAt) ** 2;
        }
        function monitorNetwork(s, m, r, dt) {
          const b = balance, clock = r.clock;
          const fee = upkeep(m.departments);
          m.energy = Math.max(0, m.energy - fee * dt);
          r.management = fee;
          const ledger = r.ledger ??= [];
          r.required = (r.required || 0) + (Math.max(0.55, m.departments * 0.083) + fee) * dt;
          const sec = Math.floor(s.time + 1e-7);
          if (!ledger.length || ledger.at(-1).sec !== sec) {
            ledger.push({ sec, reserve: m.energy, required: r.required, received: r.total * exchange(s) });
            while (ledger.length > 46) ledger.shift();
          }
          const old = ledger[0];
          const received = r.total * exchange(s) - old.received;
          const spent = s.drought ? 0 : old.reserve + received - m.energy;
          const minimum = r.required - old.required;
          r.gap = Math.max(minimum, Math.min(spent, minimum * 1.2)) - received;
          const short = s.time >= 90 && ledger.length === 46 && r.total > 0 && r.gap > m.energy + 12;
          clock.deficit = short ? clock.deficit + dt : 0;
          const total = r.history.at(-1).counts.reduce((a, v) => a + v, 0);
          const established = s.time >= b.growthStart;
          const dominant = established && m.departments >= b.dominanceMin && m.departments * 2 >= total;
          clock.monopoly = dominant ? (clock.monopoly || 0) + dt : 0;
          clock.race = established && r.lead >= (s.time < b.leadAt ? b.earlyLead : b.lateLead) ? clock.race + dt : 0;
        }
        function checkStructure(s, dt) {
          const r = s.revival, m = manager(s, 0), c = REVIVAL;
          if (s.time < r.until && s.time >= r.refill) {
            bulkSupply(s);
            r.refill = s.time + 0.5;
          }
          maintainDepartments(s, dt);
          measureGrowth(s);
          const demand = s.train ? 0 : stats(s).demand;
          r.clock.outage = r.live ? s.time - r.lastDelivery : m.flow < 1e-4 ? r.clock.outage + dt : 0;
          if (s.train) monitorNetwork(s, m, r, dt);
          else {
            r.clock.deficit = m.departments > 9 && m.energy < 3 && demand > m.flow && m.flow > 0 ? r.clock.deficit + dt : 0;
            r.clock.race = r.lead >= c.lead ? r.clock.race + dt : 0;
          }
          r.warning = null;
          let reason = null;
          for (const [key, limit] of Object.entries(s.train ? { monopoly: balance.dominanceSeconds, race: balance.leadSeconds, outage: r.total ? 65 : 95, deficit: balance.shortageSeconds } : c.limits)) {
            const exposure = r.clock[key] / limit;
            if (exposure >= 1 - 1e-7) {
              reason = key;
              break;
            }
            if (exposure >= 0.35 && (!r.warning || exposure > r.warning.exposure)) r.warning = { key, exposure, seconds: Math.ceil(limit - r.clock[key]) };
          }
          if (!s.drought && s.deposits.every((p) => p.amount <= 0)) reason = "depleted";
          if (!reason && (!m.departments || !m.recruits.length && !s.nodes.some((n) => !n.group && n.kind === "field" && n.occupied))) reason = "deficit";
          if (s.time + 1e-7 >= c.duration) {
            s.time = c.duration;
            reason ??= "deadline";
          }
          if (s.train) {
            r.risk = reason === "deficit" && r.clock.deficit + 1e-7 < balance.shortageSeconds ? null : reason;
            return;
          }
          if (reason) {
            r.collapse = { reason, time: s.time, departments: m.departments, peak: r.peak, casts: r.casts };
            emit(s, "collapse", m, { reason });
          }
        }
        function tick(s, dt) {
          if (s.revival?.collapse) return;
          if (!Number.isFinite(dt) || dt <= 0) return;
          dt = Math.min(dt, 0.1);
          s.time += dt;
          const c = CONFIG;
          for (const n of s.nodes) {
            if (s.train && n.group) continue;
            if (n.kind === "hell") {
              const m = manager(s, n.group), u = m.upgrades;
              if (m.closed) continue;
              n.stress = Math.max(0, n.stress - (n.stopped ? c.liteCooldownRecovery : c.liteRecovery) * (1 + u.cooling * 0.6) * dt);
              if (n.stress <= 45) n.safetyLock = false;
              n.stopped = Math.max(0, n.stopped - dt);
              n.boost = Math.max(0, n.boost - dt);
              if (n.group === 0 && s.revival?.live) {
                const r = s.revival;
                r.deliveries = r.deliveries.filter((d) => d.time > s.time - 15);
                m.flow = r.deliveries.reduce((v, d) => v + d.amount, 0) / 15;
                continue;
              }
              const pit = s.deposits.find((p) => p.id === n.pit), miners = s.nodes.filter((v) => v.kind === "hell" && v.pit === n.pit && !v.stopped && !s.revival?.failed.includes(v.group)).length, wanted = n.stopped ? 0 : pit.rate / Math.max(1, miners) * (1 + u.mining * 0.25 + u.output * 0.5) * (n.boost ? u.overdrive ? 4 : c.whipMultiplier : 1) * dt, amount = Math.min(pit.amount, wanted);
              pit.amount = Math.max(0, pit.amount - amount);
              const credit = amount * (s.revival ? REVIVAL.exchange : 1);
              m.flow = credit / dt;
              m.energy += credit;
            } else if (n.occupied && n.kind === "field" && n.energy > 0) {
              const fuel = fuelCost(s, n), step = Math.min(1 - n.progress, dt / duration(s, n), n.energy / fuel);
              n.progress += step;
              n.energy = Math.max(0, n.energy - step * fuel);
              if (n.progress >= 1 - 1e-8) {
                const m = manager(s, n.group), u = m.upgrades;
                m.mails++;
                let success = random(s) < chance(s, n);
                if (!success && u.followup && n.energy >= 1) {
                  n.energy -= 1;
                  success = random(s) < chance(s, n);
                  emit(s, "retry", n);
                }
                if (success && (!s.revival || m.recruits.length < 12)) {
                  const count = Math.min(s.revival ? 12 - m.recruits.length : Infinity, u.conversion && random(s) < 0.1 ? 8 : u.mass && random(s) < 0.3 ? 3 : 1);
                  for (let i = 0; i < count; i++) {
                    const person = { id: "r" + ++s.personSerial, name: "\uC2E0\uB3C4 " + s.personSerial };
                    m.recruits.push(person);
                    m.recruitedTotal++;
                    m.score++;
                  }
                  emit(s, "recruit", n, { amount: count });
                } else emit(s, "mail", n);
                n.progress = 0;
              }
            }
          }
          for (let g = 0; g < (s.train ? 1 : 5); g++) {
            const m = manager(s, g), u = m.upgrades;
            if (m.closed) continue;
            const offices = s.nodes.filter((n) => n.group === g && n.kind === "office" && n.occupied && !n.ready), hasPlans = Object.keys(PLANS).some((k) => planInfo(s, g, k).available && !queuedPlans(s, g).some((v) => v.proposal.choices.includes(k)));
            if (hasPlans) {
              if (u.joint) {
                const target = offices.slice().sort((a, b) => b.progress - a.progress)[0];
                if (target) for (const n of offices) {
                  const step = Math.min(1 - target.progress, dt / duration(s, n), n.energy / fuelCost(s, n));
                  target.progress += step;
                  n.energy = Math.max(0, n.energy - step * fuelCost(s, n));
                }
              } else for (const n of offices) {
                const step = Math.min(1 - n.progress, dt / duration(s, n), n.energy / fuelCost(s, n));
                n.progress += step;
                n.energy = Math.max(0, n.energy - step * fuelCost(s, n));
              }
              const ready = offices.find((n) => n.progress >= 1 - 1e-8);
              if (ready && s.time >= m.nextProposalAt) makeProposal(s, ready);
            }
            if (u.auto_supply && s.time >= m.nextAuto) {
              m.nextAuto = s.time + c.automationSeconds;
              const candidates = s.nodes.filter((n) => n.group === g && n.occupied && !n.ready && ["field", "office"].includes(n.kind) && n.energy < capacity(n)).sort((a, b) => {
                const priority = u.scheduled ? Number(b.kind === m.supplyPriority) - Number(a.kind === m.supplyPriority) : 0;
                return priority || a.energy / capacity(a) - b.energy / capacity(b);
              });
              let supplied = 0;
              for (const n of candidates) {
                if (supply(s, n.id, g, true)) supplied++;
                if (supplied >= (u.central ? Infinity : u.wide ? 3 : 1)) break;
              }
            }
          }
          if (s.bots) for (let g = s.managePlayer ? 0 : 1; g < (s.train ? 1 : 5); g++) {
            const m = manager(s, g);
            if (m.closed || s.time < m.nextBot) continue;
            m.nextBot = s.time + 0.45 + g * 0.08;
            const workers = s.nodes.filter((n) => n.group === g && ["field", "office"].includes(n.kind)), vacant = workers.find((n) => !n.occupied), ready = workers.find((n) => n.ready), low = workers.filter((n) => n.occupied && !n.ready && n.energy < 2).sort((a, b) => a.energy - b.energy)[0];
            const lite = get(s, "l" + g);
            if (m.energy < 12 && s.time >= m.nextRelocate) {
              m.nextRelocate = s.time + 20 + g * 4;
              const current = s.deposits.find((p) => p.id === lite.pit), estimate = (p) => p.rate / (s.nodes.filter((n) => n.kind === "hell" && n.pit === p.id && n.id !== lite.id).length + 1), next = s.deposits.filter((p) => p.amount > 50).sort((a, b) => estimate(b) - estimate(a))[0];
              if (next && estimate(next) > estimate(current) * 1.15) moveLite(s, lite.id, next.id, g);
            }
            if (vacant && m.recruits.length) staff(s, vacant.id, m.recruits[0].id, g);
            else if (ready && s.time >= m.approvalUntil) {
              const reserve = g === 0 ? 1 : 8;
              const choice = ready.proposal.choices.find((k) => {
                const p = planInfo(s, g, k);
                return p.available && m.energy >= p.cost + reserve;
              });
              if (choice || g !== 0 || s.time - ready.proposal.createdAt >= 6) decide(s, ready.id, ready.proposal.id, choice || null, g);
            } else if (low) supply(s, low.id, g);
            else {
              const lite2 = get(s, "l" + g), pit = s.deposits.find((p) => p.id === lite2.pit);
              if (pit.amount < 10) {
                const next = s.deposits.filter((p) => p.amount > 10).sort((a, b) => b.rate - a.rate)[0];
                if (next) moveLite(s, lite2.id, next.id, g);
              } else if (lite2.stress < 45 && random(s) < 0.2) click(s, lite2.id, g);
            }
          }
          if (s.revival) checkStructure(s, dt);
        }
        const api = { balance, deplete, closureDelay, exchange, network, mirror, packetSize, REVIVAL, startRevival, revivalWait, revive, receiveShipment, CONFIG, PLANS, canStaff, supportCount, bulkSupply, chance, train, configure, create, get, click, supply, staff, decide, hold, queuedPlans, moveLite, tick, capacity, planInfo, duration, fuelCost, stats, reactToWhip, growth: () => ({ available: false }) };
        if (typeof module !== "undefined") module.exports = api;
        root.HRModel = api;
      })(typeof window === "undefined" ? globalThis : window);
    }
  });

  // ../shared/solo.cjs
  var require_solo = __commonJS({
    "../shared/solo.cjs"(exports, module) {
      "use strict";
      var Pair = require_pair();
      var Hell = require_model();
      var HR = require_model2();
      function create(role, now) {
        const pair = Pair.createPair(), bot = role === "pro" ? "lite" : "pro";
        const state = bot === "lite" ? Hell.create() : HR.startRevival(HR.create());
        if (bot === "pro") {
          state.managePlayer = true;
          Object.assign(state.revival, { live: true, epoch: pair.epoch, total: 0 });
        } else state.revision = pair.assignment.revision;
        return { pair, state, role, bot, last: now, seen: now, startAt: 0, nextHit: 0, nextLoad: 0, nextWhip: 6, target: null, pressure: 0, ending: null };
      }
      function operate(r, command, params = {}) {
        return Pair.command(r.pair, { role: r.bot, clientId: "npc", command, ...params }, r.last);
      }
      function closest(s) {
        let best = null, dist = Infinity;
        for (let x = -8; x <= 8; x++) for (let z = -8; z <= 8; z++) {
          if (!Hell.remaining(s, x, z)) continue;
          const dx = (x + 0.5) * 3 - s.position.x, dz = (z + 0.5) * 3 - s.position.z;
          const distance = Math.hypot(dx, dz);
          if (distance < dist) {
            best = { x, z };
            dist = distance;
          }
        }
        return best;
      }
      function mine(r, dt) {
        const s = r.state, p = r.pair;
        Hell.tick(s, dt);
        if (p.assignment.revision > s.revision) {
          Hell.assign(s, p.assignment.pit, p.assignment.revision);
          r.target = null;
        }
        if (r.pressure !== p.pressure) {
          Hell.whip(s, p.pressure - r.pressure);
          r.pressure = p.pressure;
        }
        if (s.transition || r.last < r.restUntil) return;
        if (s.time >= r.nextLoad && (s.pile.length || s.cart.length)) {
          while (s.cart.length < Hell.rules.cartCapacity && s.pile.length) Hell.act(s, "load", { id: s.pile[0].id });
          const amount = s.cart.length;
          operate(r, "ship", { amount, shipmentId: "cart-" + s.cart[0].id });
          Hell.act(s, "dispatch");
          r.nextLoad = s.time + 1.05;
        }
        if (s.time < r.nextHit) return;
        if (!r.target) r.target = closest(s);
        const target = r.target;
        if (!target) {
          r.nextHit = s.time + 1;
          return;
        }
        const dx = (target.x + 0.5) * 3 - s.position.x, dz = (target.z + 0.5) * 3 - s.position.z;
        if (!Hell.canMine(s, target.x, target.z)) {
          const { x, z } = s.position;
          s.yaw = 0;
          Hell.walk(s, dz, dx, 0, dt);
          if (Math.hypot(s.position.x - x, s.position.z - z) < 1e-3 || Math.hypot(dx, dz) < 3) s.position = { x: x + dx, z: z + dz };
          return;
        }
        r.nextHit = s.time + 0.45 / (r.speed || 1);
        if (Hell.act(s, "mine", target) && s.lastStrike.broken) {
          r.target = null;
          r.nextHit += 0.25;
        }
      }
      function branches(s) {
        const nodes = [["crown", 0.5, 0.07, -1]];
        for (let i = 0; i < 5; i++) {
          if (HR.get(s, "m" + i).closed) continue;
          const x = i ? [0, 0.1, 0.3, 0.7, 0.9][i] : 0.5, root = nodes.length;
          nodes.push(["manager", x, 0.23, 0]);
          const team = s.nodes.filter((n) => n.group === i && n.occupied);
          const parents = [];
          for (const kind of ["office", "field"]) {
            const members = team.filter((n) => n.kind === kind);
            members.forEach((_, j) => {
              if (kind === "office") parents.push(nodes.length);
              const u = (j + 0.5) / members.length;
              nodes.push([kind, x + (u - 0.5) * (s.revival.failed.length === 4 ? 0.78 : 0.18), (kind === "field" ? 0.58 : 0.36) + 0.14 * Math.sin(3.14 * u), kind === "office" ? root : parents[j % parents.length] ?? root]);
            });
          }
          nodes.push(["hell", x, 0.89, root]);
        }
        return nodes;
      }
      function manage(r, dt) {
        const s = r.state, p = r.pair;
        HR.receiveShipment(s, { epoch: p.epoch, total: p.total, connected: true, mine: p.status.mine, assignment: p.assignment });
        HR.tick(s, dt);
        const lite = HR.get(s, "l0"), m = HR.get(s, "m0"), pit = Number(lite.pit.slice(3));
        if (p.assignment.pit !== pit) {
          operate(r, "assign", { pit });
          p.assignment.by = "NPC PRO";
        }
        if (s.time >= r.nextWhip && !lite.stopped) {
          HR.click(s, "l0");
          r.nextWhip = s.time + (m.energy < 12 ? 7 : 15);
        }
        if (s.eventSerial !== r.event) {
          for (const e of s.events) if (e.serial > (r.event || 0) && e.type === "whip" && e.group === 0) operate(r, "whip", { whipId: String(e.serial) });
          r.event = s.eventSerial;
        }
        if (s.revival.collapse) r.ending = { nodes: branches(s), result: s.revival.collapse, at: r.last + 650 };
      }
      var sessions = /* @__PURE__ */ new Map();
      function solo(b, now = Date.now()) {
        for (const [id, s2] of sessions) if (now - s2.seen > 12e4) sessions.delete(id);
        if (typeof b.npc !== "string" || b.npc.length > 64 || !["pro", "lite"].includes(b.role)) throw Error("\uC138\uC158 \uC624\uB958");
        if (!sessions.has(b.npc)) {
          if (b.round) return { reload: true };
          sessions.set(b.npc, create(b.role, now));
        }
        const r = sessions.get(b.npc), p = r.pair, s = r.state;
        if (b.role !== r.role || b.round && b.round !== p.epoch) return { reload: true };
        r.seen = now;
        if (b.command === "restart") {
          sessions.delete(b.npc);
          return { reload: true };
        }
        if (!r.startAt && b.ready) {
          r.startAt = now + 200;
          r.last = r.startAt;
        }
        if (r.startAt && !r.ending) {
          r.last = Math.max(r.last, now - 3e3);
          while (r.last + 50 <= now && !r.ending) {
            r.last += 50;
            if (r.bot === "lite") mine(r, 0.05);
            else manage(r, 0.05);
          }
        }
        if (r.bot === "lite") {
          operate(r, "heartbeat", { pit: s.pit, revision: s.revision, remaining: Hell.siteRemaining(s), mode: "mining" });
          if (b.stopped > 0) r.restUntil = now + Math.min(4, b.stopped) * 1e3;
          r.speed = Math.min(2, Math.max(1, Number(b.speed) || 1));
        } else operate(r, "heartbeat");
        Pair.command(p, b, now);
        if (b.command === "collapse" && !r.ending) {
          const nodes = r.bot === "pro" ? branches(s) : b.nodes;
          if (!Array.isArray(nodes) || !nodes.length) throw Error("\uC870\uC9C1\uB3C4 \uC624\uB958");
          r.ending = { nodes, result: r.bot === "pro" ? { reason: "test", departments: HR.get(s, "m0").departments } : b.result, at: now + 650 };
        }
        const stats = r.bot === "pro" ? { departments: HR.get(s, "m0").departments, energy: HR.get(s, "m0").energy, approved: HR.get(s, "m0").approved } : { mined: s.mined, stored: s.pile.length + s.cart.length };
        return { ...Pair.view(p, now), npc: stats, mineView: b.watchMine && r.bot === "lite" ? mineView(r) : void 0, startAt: r.startAt, ending: r.ending };
      }
      function mineView(r) {
        const { pit, position, yaw, miningSeed, whipLeft, drought, lastStrike, extracted } = r.state;
        return {
          pit,
          position,
          yaw,
          miningSeed,
          whipLeft,
          drought,
          lastStrike,
          target: r.target,
          extracted: Object.fromEntries(Object.entries(extracted).filter(([key]) => key.startsWith(pit + ":")))
        };
      }
      module.exports = { solo, create, mine, manage, branches, mineView };
    }
  });

  // ../multiplayer/server/play.cjs
  var require_play = __commonJS({
    "../multiplayer/server/play.cjs"(exports, module) {
      "use strict";
      var fs = require_fs();
      var path = require_path();
      var Pair = require_pair();
      var AI = require_solo();
      var HR = require_model2();
      var Hell = require_model();
      var { endgame, capacity } = require_deposits();
      var files = /* @__PURE__ */ new Map([["/train.js", "multiplayer/client/train.js"], ["/duo.js", "shared/duo.js"], ["/finale.js", "shared/finale.js"]]);
      for (const [route, lab, extras] of [["/heaven/", "hr-lab", ["pair.js"]], ["/hell/", "hell-lab", ["scene.js", "pickaxe.wav"]]]) {
        files.set(route + "deposits.js", "shared/deposits.js");
        for (const name of ["", "index.html", "model.js", "style.css", "app.js", ...extras]) files.set(route + name, lab + "/" + (name || "index.html"));
      }
      function serve(route, req, res) {
        const file = files.get(route);
        if (!file) return false;
        const type = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".wav": "audio/wav" }[path.extname(file)];
        let data = fs.readFileSync(path.resolve(__dirname, "../..", file));
        if (type === "text/html") data = data.toString().replace('<script src="deposits.js">', '<script src="/train.js"><\/script><script src="/faith.js"><\/script><script src="/finale.js"><\/script><script src="/duo.js"><\/script><script src="deposits.js">');
        res.writeHead(200, { "Content-Type": type + "; charset=utf-8", "Cache-Control": "no-store" });
        res.end(req.method === "HEAD" ? "" : data);
        return true;
      }
      function deny() {
        throw Object.assign(Error("\uBC30\uC815 \uC815\uBCF4\uB97C \uD655\uC778\uD558\uC138\uC694."), { status: 403 });
      }
      function build(r, now) {
        const teams = r.pairs.map((link) => {
          const pro = r.players.find((p) => p.slotId === link.proSlot), lite = r.players.find((p) => p.slotId === link.liteSlot);
          const pair = Pair.createPair();
          pair.epoch = link.id;
          pair.nextNpc = Infinity;
          function bot(role) {
            const ai = AI.create(role, now);
            ai.pair = pair;
            if (role === "lite") {
              HR.network(ai.state);
              ai.state.revival.epoch = pair.epoch;
            }
            return ai;
          }
          return {
            human: !lite.isNpc || !pro.isNpc,
            standby: null,
            id: link.id,
            pro: pro.id,
            lite: lite.id,
            pair,
            miner: lite.isNpc ? bot("pro") : null,
            manager: pro.isNpc ? bot("lite") : null,
            report: { office: 3, field: 6 },
            feeds: {},
            last: 0
          };
        });
        return { teams, seen: now, start: 0 };
      }
      function simulate(t, now) {
        const { miner, manager, pair: p } = t;
        t.last = Math.max(t.last, now - 2500);
        while (t.last + 100 <= now) {
          t.last += 100;
          if (miner) {
            miner.last = t.last;
            const before = p.total;
            AI.mine(miner, 0.1);
            if (p.total > before) miner.nextLoad = miner.state.time + 5.5;
            const s = miner.state;
            Pair.command(p, { role: "lite", clientId: "npc", command: "heartbeat", pit: s.pit, revision: s.revision, remaining: Hell.siteRemaining(s), mode: "mining" }, t.last);
          }
          if (manager) {
            manager.last = t.last;
            const mine = p.status.mine;
            if (mine?.revision === p.assignment.revision && mine.remaining === 0) {
              const next = manager.state.deposits.filter((d) => d.amount > 0 && d.id !== "pit" + mine.pit).sort((a, b) => b.rate - a.rate)[0];
              if (next) HR.moveLite(manager.state, "l0", next.id);
            }
            AI.manage(manager, 0.1);
            Pair.command(p, { role: "pro", clientId: "npc", command: "heartbeat" }, t.last);
          }
        }
        if (manager) {
          const s = manager.state, own = s.nodes.filter((n) => !n.group && n.occupied);
          t.report = { office: own.filter((n) => n.kind === "office").length, field: own.filter((n) => n.kind === "field").length, energy: HR.get(s, "m0").energy, risk: s.revival.risk };
        }
        if (t.total !== p.total) {
          if (p.total) t.delivery = now;
          t.total = p.total;
        }
      }
      var branch = (t) => ({ office: t.report.office, field: t.report.field, pit: t.pair.assignment.pit });
      var others = (g, t) => g.teams.filter((x) => x !== t).map(branch);
      function outcome(g, now) {
        const active = g.teams.filter((t) => t.human);
        const elapsed = now - g.start;
        if (elapsed >= endgame.fall * 1e3) return "depleted";
        const blocked = active.filter((t) => now - (t.delivery || g.start) >= (t.delivery ? 65e3 : 95e3));
        if (blocked.length === active.length) return "outage";
        if (elapsed < 9e4) return;
        if (active.some((t) => t.report.risk === "monopoly")) return "monopoly";
        if (active.some((t) => t.report.risk === "race")) return "race";
        if (elapsed < endgame.start * 1e3 && active.every((t) => t.report.risk === "depleted")) return "depleted";
        if (active.filter((t) => blocked.includes(t) || t.report.risk === "deficit").length > active.length / 2) return "deficit";
      }
      function branchTable(report) {
        const { office, field, tree } = report;
        if (!Array.isArray(tree) || tree.length !== office + field) return null;
        return tree.every((row, j) => Array.isArray(row) && row.length === 2 && Number.isInteger(row[0]) && row[0] >= -1 && row[0] < j && Number.isFinite(row[1]) && Math.abs(row[1]) < 1e6) ? tree : null;
      }
      function finale(g, reason, now) {
        const nodes = [["crown", 0.5, 0.068, -1]];
        const noise = (i) => {
          const v = Math.sin(i * 31.78 + 45.19) * 14257;
          return v - Math.floor(v);
        };
        const weight = (t) => Math.sqrt(t.report.office + t.report.field + 13);
        const sum = g.teams.reduce((v, t) => v + weight(t), 0);
        let start = 0.015;
        for (const [i, t] of g.teams.entries()) {
          let spread = function(list, left, width, parent) {
            const total = list.reduce((a, b) => a + b.weight, 0);
            list.sort((a, b) => a.order - b.order);
            for (const n of list) {
              const w = width * n.weight / total, idx = nodes.length, key = seed + n.j * 3;
              const officeNode = n.kind === "office", p = nodes[parent];
              const level = (n.depth - 1) / Math.max(1, max[n.kind] - 1);
              const base = officeNode ? p[0] === "manager" ? p[2] + 0.079 : 0.298 : 0.465 + 0.123 * noise(key + 4);
              const step = Math.min(0.022, (officeNode ? 0.16 : 0.24) / max[n.kind]);
              const end = (officeNode ? 0.52 : 0.846) - step * (max[n.kind] - n.depth);
              const targetY = Math.max(p[2] + 0.026, base + (end - base) * level + 0.034 * (noise(key + 1) - 0.5));
              const targetX = left + w * (0.26 + 0.48 * noise(key));
              let x, y, best = -1;
              for (let a = 0; a < 16; a++) {
                const cx = Math.max(start + 6e-3, Math.min(start + span - 6e-3, targetX + (noise(key + 11 * a) - 0.5) * 0.034));
                const cy = Math.max(p[2] + step, Math.min(end, targetY + (noise(key + 7 * a) - 0.5) * 0.062));
                let clearance = 1;
                for (let b = root + 1; b < idx; b++) {
                  const dx = (nodes[b][1] - cx) * 1.74, dy = nodes[b][2] - cy;
                  clearance = Math.min(clearance, (dx * dx + dy * dy) / 62e-5);
                }
                if (clearance > best) {
                  best = clearance;
                  x = cx;
                  y = cy;
                }
                if (best >= 1) break;
              }
              nodes.push([n.kind, x, y, parent]);
              spread(n.children, left, w, idx);
              left += w;
            }
          };
          const span = 0.97 * weight(t) / sum, mid = start + span * (0.43 + 0.14 * noise(i + 212)), root = nodes.length;
          const { office, field } = t.report;
          nodes.push(["manager", mid, 0.18 + 0.085 * noise(i + 13), 0]);
          const seed = i * 277, tree = t.tree?.length === office + field ? t.tree : null;
          const roots = [], items = [], max = { office: 1, field: 1 };
          for (let j = 0; j < office + field; j++) {
            const kind = j < office ? "office" : "field", k = kind === "office" ? j : j - office;
            const local = k < 3 ? -1 : Math.floor((k - 3) * 0.55);
            const fallback = kind === "office" ? local : local < 0 ? Math.min(office, 3) - 1 - k % Math.max(1, Math.min(office, 3)) : office + local;
            const parent = items[tree ? tree[j][0] : fallback];
            const depth = parent?.kind === kind ? parent.depth + 1 : 1;
            max[kind] = Math.max(max[kind], depth);
            const item = { kind, depth, j, order: tree ? tree[j][1] : noise(seed + j), children: [], weight: 1 };
            (parent ? parent.children : roots).push(item);
            items.push(item);
          }
          for (let j = items.length - 1; j >= 0; j--) {
            const n = items[j];
            n.weight = Math.max(1, n.children.reduce((a, b) => a + b.weight, 0));
          }
          spread(roots, start + span * 0.035, span * 0.93, root);
          nodes.push(["hell", start + span * (0.25 + 0.5 * noise(seed + 16)), 0.895 + 0.05 * noise(seed + 9), root]);
          start += span;
        }
        return { nodes, result: { reason, time: (now - g.start) / 1e3 }, at: now + 900 };
      }
      module.exports = function(engine2, clock = Date.now) {
        const games = /* @__PURE__ */ new Map();
        function tick() {
          const now = clock();
          for (const [code, g] of games) {
            const r = engine2.rooms[code];
            if (!r || now - g.seen > 6e5) {
              games.delete(code);
              continue;
            }
            if (r.phase !== "MAIN_GAME" || g.ending) continue;
            if (!g.start) {
              g.start = r.phaseAt + 900;
              for (const t of g.teams) t.last = g.start;
            }
            if (now < g.start) continue;
            for (const t of g.teams) {
              const lite = r.players.find((x) => x.id === t.lite);
              const pro = r.players.find((x) => x.id === t.pro);
              if (!lite.isNpc && !t.miner && now - lite.seen > r.config.takeoverMs) {
                const bot = t.standby ?? AI.create("pro", now);
                bot.pair = t.pair;
                bot.last = now;
                bot.pressure = t.pair.pressure;
                bot.state.revision = 0;
                bot.target = null;
                t.miner = bot;
                t.standby = bot;
                t.pair.lite = { id: null, seen: 0 };
              }
              if (!pro.isNpc && now - pro.seen > r.config.takeoverMs) {
                t.report.risk = null;
                const mine = t.pair.status.mine;
                if (mine?.remaining === 0 && mine.revision === t.pair.assignment.revision) {
                  t.pair.assignment = { pit: (mine.pit + 1) % require_deposits().sites.length, revision: mine.revision + 1, by: "NPC" };
                }
              }
              if (t.manager) HR.mirror(t.manager.state, others(g, t));
              const elapsed = (now - g.start) / 1e3;
              if (t.miner) {
                Hell.deplete(t.miner.state, elapsed);
                const target = t.miner.target;
                if (target && !Hell.remaining(t.miner.state, target.x, target.z)) t.miner.target = null;
              }
              simulate(t, now);
              if (t.manager) HR.deplete(t.manager.state, elapsed);
              if (elapsed >= endgame.dry) {
                t.report.energy = Math.min(t.report.energy || 0, 180 * capacity(elapsed));
                t.pair.status.mine = { pit: t.pair.assignment.pit, revision: t.pair.assignment.revision, remaining: 0 };
              }
              const link = r.pairs.find((x) => x.id === t.id);
              link.transferred = t.total;
              r.players.find((x) => x.id === t.lite).records.supplied = t.total;
              const seat = r.seats.find((x) => x.id === link.proSlot);
              seat.organization.size = t.report.office + t.report.field;
              seat.sulfur = t.report.energy || 0;
            }
            const reason = outcome(g, now);
            if (reason) {
              r.finale = g.ending = finale(g, reason, now);
              engine2.finish(r);
              for (const t of g.teams) t.feeds = {};
            }
          }
        }
        function request(b, portal = false) {
          const { r, p } = engine2.auth(b.train?.code, b.train?.token), now = clock(), role = b.role;
          const seat = r.seats.find((s) => s.id === p.slotId);
          if (!seat || seat.role.toLowerCase() !== role || !["MAIN_GAME", "WORK_BRIEFING", "ENDING"].includes(r.phase)) deny();
          engine2.touch(r, p);
          if (!games.has(r.code)) games.set(r.code, build(r, now));
          const g = games.get(r.code), t = g.teams.find((x) => x[role] === p.id), pair = t.pair;
          if (b.round && b.round !== pair.epoch) deny();
          g.seen = now;
          const other = role === "lite" ? "pro" : "lite", partner = r.players.find((x) => x.id === t[other]);
          if (r.finale) return { epoch: pair.epoch, now, ending: r.finale };
          if (portal) {
            if (!g.start || partner.isNpc || b.round !== pair.epoch) deny();
            const feed = t.feeds[role] ??= {}, peer = t.feeds[other];
            feed.watching = b.watch ? now : 0;
            if (typeof b.image === "string" && b.image.startsWith("data:image/jpeg;base64,")) Object.assign(feed, { image: b.image, label: String(b.label).slice(0, 80), at: now });
            return b.watch && now - peer?.at < 1200 ? { image: peer.image, label: peer.label } : {};
          }
          if (g.start && now - g.start >= endgame.empty * 1e3 && b.command === "ship" && !pair.shipped.has(p.id + ":" + b.shipmentId)) throw Object.assign(Error("\uC720\uD669 \uACE0\uAC08"), { status: 409 });
          if (b.command !== "heartbeat" && (!g.start || now < g.start || !(role === "lite" ? ["ship"] : ["assign", "whip"]).includes(b.command))) deny();
          r.train = true;
          if (b.ready) engine2.reportReady(r, p);
          if (r.phase === "MAIN_GAME" && !g.start) {
            g.start = r.phaseAt + 900;
            for (const x of g.teams) x.last = g.start;
          }
          if (role === "pro" && b.report && g.start) {
            const { office, field, speed, stopped, risk, energy } = b.report;
            if (![office, field].every((x) => Number.isInteger(x) && x >= 0 && x <= 250) || !Number.isFinite(energy)) deny();
            if (office !== t.report.office || field !== t.report.field) t.tree = null;
            if (b.report.tree) t.tree = branchTable(b.report);
            t.report = { office, field, energy: now - g.start >= endgame.empty * 1e3 ? 0 : energy, risk };
            if (t.miner) {
              t.miner.speed = Math.min(2, Math.max(1, Number(speed) || 1));
              if (stopped > 0) t.miner.restUntil = now + Math.min(4, stopped) * 1e3;
            }
          }
          if (role === "lite" && t.standby && t.miner) {
            t.miner = null;
            pair.lite = { id: null, seen: 0 };
          }
          const v = Pair.command(pair, { ...b, broken: false, clientId: p.id }, now);
          pair.nextNpc = Infinity;
          if (b.command === "assign") pair.assignment.by = p.name;
          if (b.command === "ship" && t.total !== pair.total) {
            t.delivery = now;
            t.total = pair.total;
          }
          const humans = r.players.filter((x) => !x.isNpc);
          return {
            ...v,
            now,
            mineView: role === "pro" && b.watchMine && t.miner ? AI.mineView(t.miner) : void 0,
            startAt: g.start,
            partner: partner.name,
            substitute: !!(t.miner && t.standby),
            bot: partner.isNpc,
            humans: humans.length,
            liteStanding: role === "lite" ? { rank: 1 + g.teams.filter((x) => x.pair.total > pair.total).length, count: g.teams.length } : void 0,
            readyCount: humans.filter((x) => x.workReady).length,
            teams: role === "pro" ? others(g, t) : void 0,
            npc: t.manager ? { departments: t.report.office + t.report.field } : void 0,
            watching: now - t.feeds[other]?.watching < 900
          };
        }
        return { serve, request, tick };
      };
    }
  });

  // <stdin>
  window.engine = require_engine().createEngine({ config: { allowTestControls: false, pollMs: 850 } });
  window.play = require_play()(engine);
  setInterval(() => {
    engine.tick();
    play.tick();
  }, 200);
})();
/*! Bundled license information:

@noble/hashes/utils.js:
  (*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) *)
*/
