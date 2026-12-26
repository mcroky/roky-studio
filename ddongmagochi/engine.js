//region block: polyfills
if (typeof Math.imul === 'undefined') {
  Math.imul = function imul(a, b) {
    return (a & 4.29490176E9) * (b & 65535) + (a & 65535) * (b | 0) | 0;
  };
}
if (typeof ArrayBuffer.isView === 'undefined') {
  ArrayBuffer.isView = function (a) {
    return a != null && a.__proto__ != null && a.__proto__.__proto__ === Int8Array.prototype.__proto__;
  };
}
if (typeof Array.prototype.fill === 'undefined') {
  // Polyfill from https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fill#Polyfill
  Object.defineProperty(Array.prototype, 'fill', {value: function (value) {
    // Steps 1-2.
    if (this == null) {
      throw new TypeError('this is null or not defined');
    }
    var O = Object(this); // Steps 3-5.
    var len = O.length >>> 0; // Steps 6-7.
    var start = arguments[1];
    var relativeStart = start >> 0; // Step 8.
    var k = relativeStart < 0 ? Math.max(len + relativeStart, 0) : Math.min(relativeStart, len); // Steps 9-10.
    var end = arguments[2];
    var relativeEnd = end === undefined ? len : end >> 0; // Step 11.
    var finalValue = relativeEnd < 0 ? Math.max(len + relativeEnd, 0) : Math.min(relativeEnd, len); // Step 12.
    while (k < finalValue) {
      O[k] = value;
      k++;
    }
    ; // Step 13.
    return O;
  }});
}
[Int8Array, Int16Array, Uint16Array, Int32Array, Float32Array, Float64Array].forEach(function (TypedArray) {
  if (typeof TypedArray.prototype.fill === 'undefined') {
    Object.defineProperty(TypedArray.prototype, 'fill', {value: Array.prototype.fill});
  }
});
if (typeof Math.clz32 === 'undefined') {
  Math.clz32 = function (log, LN2) {
    return function (x) {
      var asUint = x >>> 0;
      if (asUint === 0) {
        return 32;
      }
      return 31 - (log(asUint) / LN2 | 0) | 0; // the "| 0" acts like math.floor
    };
  }(Math.log, Math.LN2);
}
//endregion
globalThis['kotlin-kotlin-stdlib'] = function (_) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var isView = ArrayBuffer.isView;
  var clz32 = Math.clz32;
  //endregion
  //region block: pre-declaration
  initMetadataForInterface(CharSequence, 'CharSequence');
  initMetadataForClass(Number_0, 'Number');
  initMetadataForClass(Char, 'Char');
  initMetadataForInterface(Collection, 'Collection');
  initMetadataForInterface(KtList, 'List', VOID, VOID, [Collection]);
  initMetadataForInterface(KtSet, 'Set', VOID, VOID, [Collection]);
  initMetadataForInterface(Entry, 'Entry');
  initMetadataForInterface(KtMap, 'Map');
  initMetadataForCompanion(Companion);
  initMetadataForClass(Enum, 'Enum');
  initMetadataForCompanion(Companion_0);
  initMetadataForClass(Long, 'Long', VOID, Number_0);
  initMetadataForObject(Unit, 'Unit');
  initMetadataForClass(AbstractCollection, 'AbstractCollection', VOID, VOID, [Collection]);
  initMetadataForClass(AbstractMutableCollection, 'AbstractMutableCollection', VOID, AbstractCollection, [AbstractCollection, Collection]);
  initMetadataForClass(IteratorImpl, 'IteratorImpl');
  initMetadataForClass(AbstractMutableList, 'AbstractMutableList', VOID, AbstractMutableCollection, [AbstractMutableCollection, KtList, Collection]);
  initMetadataForClass(AbstractMap, 'AbstractMap', VOID, VOID, [KtMap]);
  initMetadataForClass(AbstractMutableMap, 'AbstractMutableMap', VOID, AbstractMap, [AbstractMap, KtMap]);
  initMetadataForClass(AbstractMutableSet, 'AbstractMutableSet', VOID, AbstractMutableCollection, [AbstractMutableCollection, Collection, KtSet]);
  initMetadataForCompanion(Companion_1);
  initMetadataForClass(ArrayList, 'ArrayList', ArrayList_init_$Create$, AbstractMutableList, [AbstractMutableList, KtList, Collection]);
  initMetadataForClass(HashMap, 'HashMap', HashMap_init_$Create$, AbstractMutableMap, [AbstractMutableMap, KtMap]);
  initMetadataForClass(HashMapEntrySetBase, 'HashMapEntrySetBase', VOID, AbstractMutableSet, [Collection, KtSet, AbstractMutableSet]);
  initMetadataForClass(HashMapEntrySet, 'HashMapEntrySet', VOID, HashMapEntrySetBase);
  initMetadataForClass(HashSet, 'HashSet', HashSet_init_$Create$, AbstractMutableSet, [AbstractMutableSet, Collection, KtSet]);
  initMetadataForCompanion(Companion_2);
  initMetadataForClass(Itr, 'Itr');
  initMetadataForClass(KeysItr, 'KeysItr', VOID, Itr);
  initMetadataForClass(EntriesItr, 'EntriesItr', VOID, Itr);
  initMetadataForClass(EntryRef, 'EntryRef', VOID, VOID, [Entry]);
  function containsAllEntries(m) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(m, Collection)) {
        tmp = m.i();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = m.e();
      while (_iterator__ex2g4s.f()) {
        var element = _iterator__ex2g4s.g();
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var entry = element;
        var tmp_0;
        if (!(entry == null) ? isInterface(entry, Entry) : false) {
          tmp_0 = this.l4(entry);
        } else {
          tmp_0 = false;
        }
        if (!tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  }
  initMetadataForInterface(InternalMap, 'InternalMap');
  initMetadataForClass(InternalHashMap, 'InternalHashMap', InternalHashMap_init_$Create$, VOID, [InternalMap]);
  initMetadataForClass(LinkedHashMap, 'LinkedHashMap', LinkedHashMap_init_$Create$, HashMap, [HashMap, KtMap]);
  initMetadataForClass(LinkedHashSet, 'LinkedHashSet', LinkedHashSet_init_$Create$, HashSet, [HashSet, Collection, KtSet]);
  initMetadataForClass(Exception, 'Exception', Exception_init_$Create$, Error);
  initMetadataForClass(RuntimeException, 'RuntimeException', RuntimeException_init_$Create$, Exception);
  initMetadataForClass(IllegalArgumentException, 'IllegalArgumentException', IllegalArgumentException_init_$Create$, RuntimeException);
  initMetadataForClass(IllegalStateException, 'IllegalStateException', IllegalStateException_init_$Create$, RuntimeException);
  initMetadataForClass(UnsupportedOperationException, 'UnsupportedOperationException', UnsupportedOperationException_init_$Create$, RuntimeException);
  initMetadataForClass(NoSuchElementException, 'NoSuchElementException', NoSuchElementException_init_$Create$, RuntimeException);
  initMetadataForClass(IndexOutOfBoundsException, 'IndexOutOfBoundsException', IndexOutOfBoundsException_init_$Create$, RuntimeException);
  initMetadataForClass(ConcurrentModificationException, 'ConcurrentModificationException', ConcurrentModificationException_init_$Create$, RuntimeException);
  initMetadataForClass(NullPointerException, 'NullPointerException', NullPointerException_init_$Create$, RuntimeException);
  initMetadataForClass(NoWhenBranchMatchedException, 'NoWhenBranchMatchedException', NoWhenBranchMatchedException_init_$Create$, RuntimeException);
  initMetadataForClass(ClassCastException, 'ClassCastException', ClassCastException_init_$Create$, RuntimeException);
  initMetadataForClass(StringBuilder, 'StringBuilder', StringBuilder_init_$Create$_0, VOID, [CharSequence]);
  initMetadataForClass(IteratorImpl_0, 'IteratorImpl');
  initMetadataForCompanion(Companion_3);
  initMetadataForClass(AbstractList, 'AbstractList', VOID, AbstractCollection, [AbstractCollection, KtList]);
  initMetadataForCompanion(Companion_4);
  initMetadataForCompanion(Companion_5);
  initMetadataForObject(EmptyList, 'EmptyList', VOID, VOID, [KtList]);
  initMetadataForObject(EmptyIterator, 'EmptyIterator');
  initMetadataForObject(EmptyMap, 'EmptyMap', VOID, VOID, [KtMap]);
  initMetadataForObject(EmptySet, 'EmptySet', VOID, VOID, [KtSet]);
  initMetadataForClass(EnumEntriesList, 'EnumEntriesList', VOID, AbstractList, [KtList, AbstractList]);
  initMetadataForClass(Random, 'Random');
  initMetadataForObject(Default, 'Default', VOID, Random);
  initMetadataForCompanion(Companion_6);
  initMetadataForClass(XorWowRandom, 'XorWowRandom', VOID, Random);
  initMetadataForClass(Pair, 'Pair');
  //endregion
  function CharSequence() {
  }
  function Number_0() {
  }
  function toSet(_this__u8e3s4) {
    switch (_this__u8e3s4.length) {
      case 0:
        return emptySet();
      case 1:
        return setOf(_this__u8e3s4[0]);
      default:
        return toCollection(_this__u8e3s4, LinkedHashSet_init_$Create$_0(mapCapacity(_this__u8e3s4.length)));
    }
  }
  function toCollection(_this__u8e3s4, destination) {
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var item = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      destination.c(item);
    }
    return destination;
  }
  function indexOf(_this__u8e3s4, element) {
    if (element == null) {
      var inductionVariable = 0;
      var last = _this__u8e3s4.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (_this__u8e3s4[index] == null) {
            return index;
          }
        }
         while (inductionVariable <= last);
    } else {
      var inductionVariable_0 = 0;
      var last_0 = _this__u8e3s4.length - 1 | 0;
      if (inductionVariable_0 <= last_0)
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (equals(element, _this__u8e3s4[index_0])) {
            return index_0;
          }
        }
         while (inductionVariable_0 <= last_0);
    }
    return -1;
  }
  function joinToString(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinTo(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.d(prefix);
    var count = 0;
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    $l$loop: while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      count = count + 1 | 0;
      if (count > 1) {
        buffer.d(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.d(truncated);
    }
    buffer.d(postfix);
    return buffer;
  }
  function getOrNull(_this__u8e3s4, index) {
    return (0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false) ? _this__u8e3s4[index] : null;
  }
  function joinToString_0(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo_0(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinTo_0(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.d(prefix);
    var count = 0;
    var _iterator__ex2g4s = _this__u8e3s4.e();
    $l$loop: while (_iterator__ex2g4s.f()) {
      var element = _iterator__ex2g4s.g();
      count = count + 1 | 0;
      if (count > 1) {
        buffer.d(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.d(truncated);
    }
    buffer.d(postfix);
    return buffer;
  }
  function coerceIn(_this__u8e3s4, minimumValue, maximumValue) {
    if (minimumValue > maximumValue)
      throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
    if (_this__u8e3s4 < minimumValue)
      return minimumValue;
    if (_this__u8e3s4 > maximumValue)
      return maximumValue;
    return _this__u8e3s4;
  }
  function coerceAtLeast(_this__u8e3s4, minimumValue) {
    return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
  }
  function coerceAtMost(_this__u8e3s4, maximumValue) {
    return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
  }
  function coerceAtLeast_0(_this__u8e3s4, minimumValue) {
    return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
  }
  function _Char___init__impl__6a9atx(value) {
    return value;
  }
  function _get_value__a43j40($this) {
    return $this;
  }
  function toString($this) {
    // Inline function 'kotlin.js.unsafeCast' call
    return String.fromCharCode(_get_value__a43j40($this));
  }
  function Char() {
  }
  function KtList() {
  }
  function Collection() {
  }
  function KtSet() {
  }
  function Entry() {
  }
  function KtMap() {
  }
  function Companion() {
  }
  var Companion_instance;
  function Companion_getInstance() {
    return Companion_instance;
  }
  function Enum(name, ordinal) {
    this.r_1 = name;
    this.s_1 = ordinal;
  }
  protoOf(Enum).equals = function (other) {
    return this === other;
  };
  protoOf(Enum).hashCode = function () {
    return identityHashCode(this);
  };
  protoOf(Enum).toString = function () {
    return this.r_1;
  };
  function toString_0(_this__u8e3s4) {
    var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : toString_1(_this__u8e3s4);
    return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
  }
  function Companion_0() {
    Companion_instance_0 = this;
    this.t_1 = new Long(0, -2147483648);
    this.u_1 = new Long(-1, 2147483647);
    this.v_1 = 8;
    this.w_1 = 64;
  }
  var Companion_instance_0;
  function Companion_getInstance_0() {
    if (Companion_instance_0 == null)
      new Companion_0();
    return Companion_instance_0;
  }
  function Long(low, high) {
    Companion_getInstance_0();
    Number_0.call(this);
    this.x_1 = low;
    this.y_1 = high;
  }
  protoOf(Long).z = function (other) {
    return compare(this, other);
  };
  protoOf(Long).a1 = function (other) {
    return add(this, other);
  };
  protoOf(Long).b1 = function (other) {
    return subtract(this, other);
  };
  protoOf(Long).c1 = function (other) {
    return divide(this, other);
  };
  protoOf(Long).d1 = function () {
    return this.e1().a1(new Long(1, 0));
  };
  protoOf(Long).e1 = function () {
    return new Long(~this.x_1, ~this.y_1);
  };
  protoOf(Long).f1 = function () {
    return this.x_1;
  };
  protoOf(Long).g1 = function () {
    return toNumber(this);
  };
  protoOf(Long).toString = function () {
    return toStringImpl(this, 10);
  };
  protoOf(Long).equals = function (other) {
    var tmp;
    if (other instanceof Long) {
      tmp = equalsLong(this, other);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Long).hashCode = function () {
    return hashCode_0(this);
  };
  protoOf(Long).valueOf = function () {
    return this.g1();
  };
  function implement(interfaces) {
    var maxSize = 1;
    var masks = [];
    var inductionVariable = 0;
    var last = interfaces.length;
    while (inductionVariable < last) {
      var i = interfaces[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var currentSize = maxSize;
      var tmp0_elvis_lhs = i.prototype.$imask$;
      var imask = tmp0_elvis_lhs == null ? i.$imask$ : tmp0_elvis_lhs;
      if (!(imask == null)) {
        masks.push(imask);
        currentSize = imask.length;
      }
      var iid = i.$metadata$.iid;
      var tmp;
      if (iid == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp = bitMaskWith(iid);
      }
      var iidImask = tmp;
      if (!(iidImask == null)) {
        masks.push(iidImask);
        currentSize = Math.max(currentSize, iidImask.length);
      }
      if (currentSize > maxSize) {
        maxSize = currentSize;
      }
    }
    return compositeBitMask(maxSize, masks);
  }
  function bitMaskWith(activeBit) {
    var numberIndex = activeBit >> 5;
    var intArray = new Int32Array(numberIndex + 1 | 0);
    var positionInNumber = activeBit & 31;
    var numberWithSettledBit = 1 << positionInNumber;
    intArray[numberIndex] = intArray[numberIndex] | numberWithSettledBit;
    return intArray;
  }
  function compositeBitMask(capacity, masks) {
    var tmp = 0;
    var tmp_0 = new Int32Array(capacity);
    while (tmp < capacity) {
      var tmp_1 = tmp;
      var result = 0;
      var inductionVariable = 0;
      var last = masks.length;
      while (inductionVariable < last) {
        var mask = masks[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        if (tmp_1 < mask.length) {
          result = result | mask[tmp_1];
        }
      }
      tmp_0[tmp_1] = result;
      tmp = tmp + 1 | 0;
    }
    return tmp_0;
  }
  function isBitSet(_this__u8e3s4, possibleActiveBit) {
    var numberIndex = possibleActiveBit >> 5;
    if (numberIndex > _this__u8e3s4.length)
      return false;
    var positionInNumber = possibleActiveBit & 31;
    var numberWithSettledBit = 1 << positionInNumber;
    return !((_this__u8e3s4[numberIndex] & numberWithSettledBit) === 0);
  }
  function get_buf() {
    _init_properties_bitUtils_kt__nfcg4k();
    return buf;
  }
  var buf;
  function get_bufFloat64() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufFloat64;
  }
  var bufFloat64;
  var bufFloat32;
  function get_bufInt32() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufInt32;
  }
  var bufInt32;
  function get_lowIndex() {
    _init_properties_bitUtils_kt__nfcg4k();
    return lowIndex;
  }
  var lowIndex;
  function get_highIndex() {
    _init_properties_bitUtils_kt__nfcg4k();
    return highIndex;
  }
  var highIndex;
  function getNumberHashCode(obj) {
    _init_properties_bitUtils_kt__nfcg4k();
    // Inline function 'kotlin.js.jsBitwiseOr' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    if ((obj | 0) === obj) {
      return numberToInt(obj);
    }
    get_bufFloat64()[0] = obj;
    return imul(get_bufInt32()[get_highIndex()], 31) + get_bufInt32()[get_lowIndex()] | 0;
  }
  var properties_initialized_bitUtils_kt_i2bo3e;
  function _init_properties_bitUtils_kt__nfcg4k() {
    if (!properties_initialized_bitUtils_kt_i2bo3e) {
      properties_initialized_bitUtils_kt_i2bo3e = true;
      buf = new ArrayBuffer(8);
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufFloat64 = new Float64Array(get_buf());
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufFloat32 = new Float32Array(get_buf());
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufInt32 = new Int32Array(get_buf());
      // Inline function 'kotlin.run' call
      get_bufFloat64()[0] = -1.0;
      lowIndex = !(get_bufInt32()[0] === 0) ? 1 : 0;
      highIndex = 1 - get_lowIndex() | 0;
    }
  }
  function isString(a) {
    return typeof a === 'string';
  }
  function charSequenceLength(a) {
    var tmp;
    if (isString(a)) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = a.length;
    } else {
      tmp = a.a();
    }
    return tmp;
  }
  function charSequenceSubSequence(a, startIndex, endIndex) {
    var tmp;
    if (isString(a)) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = a.substring(startIndex, endIndex);
    } else {
      tmp = a.b(startIndex, endIndex);
    }
    return tmp;
  }
  function arrayToString(array) {
    return joinToString(array, ', ', '[', ']', VOID, VOID, arrayToString$lambda);
  }
  function arrayToString$lambda(it) {
    return toString_1(it);
  }
  function identityHashCode(obj) {
    return getObjectHashCode(obj);
  }
  function getObjectHashCode(obj) {
    // Inline function 'kotlin.js.jsIn' call
    if (!('kotlinHashCodeValue$' in obj)) {
      var hash = calculateRandomHash();
      var descriptor = new Object();
      descriptor.value = hash;
      descriptor.enumerable = false;
      Object.defineProperty(obj, 'kotlinHashCodeValue$', descriptor);
    }
    // Inline function 'kotlin.js.unsafeCast' call
    return obj['kotlinHashCodeValue$'];
  }
  function calculateRandomHash() {
    // Inline function 'kotlin.js.jsBitwiseOr' call
    return Math.random() * 4.294967296E9 | 0;
  }
  function defineProp(obj, name, getter, setter) {
    return Object.defineProperty(obj, name, {configurable: true, get: getter, set: setter});
  }
  function objectCreate(proto) {
    proto = proto === VOID ? null : proto;
    return Object.create(proto);
  }
  function toString_1(o) {
    var tmp;
    if (o == null) {
      tmp = 'null';
    } else if (isArrayish(o)) {
      tmp = '[...]';
    } else if (!(typeof o.toString === 'function')) {
      tmp = anyToString(o);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = o.toString();
    }
    return tmp;
  }
  function anyToString(o) {
    return Object.prototype.toString.call(o);
  }
  function hashCode(obj) {
    if (obj == null)
      return 0;
    var typeOf = typeof obj;
    var tmp;
    switch (typeOf) {
      case 'object':
        tmp = 'function' === typeof obj.hashCode ? obj.hashCode() : getObjectHashCode(obj);
        break;
      case 'function':
        tmp = getObjectHashCode(obj);
        break;
      case 'number':
        tmp = getNumberHashCode(obj);
        break;
      case 'boolean':
        // Inline function 'kotlin.js.unsafeCast' call

        tmp = getBooleanHashCode(obj);
        break;
      case 'string':
        tmp = getStringHashCode(String(obj));
        break;
      case 'bigint':
        tmp = getBigIntHashCode(obj);
        break;
      case 'symbol':
        tmp = getSymbolHashCode(obj);
        break;
      default:
        tmp = function () {
          throw new Error('Unexpected typeof `' + typeOf + '`');
        }();
        break;
    }
    return tmp;
  }
  function getBooleanHashCode(value) {
    return value ? 1231 : 1237;
  }
  function getStringHashCode(str) {
    var hash = 0;
    var length = str.length;
    var inductionVariable = 0;
    var last = length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.js.asDynamic' call
        var code = str.charCodeAt(i);
        hash = imul(hash, 31) + code | 0;
      }
       while (!(i === last));
    return hash;
  }
  function getBigIntHashCode(value) {
    var shiftNumber = BigInt(32);
    var MASK = BigInt(4.294967295E9);
    var bigNumber = value < 0 ? -value : value;
    var hashCode = 0;
    var signum = value < 0 ? -1 : 1;
    while (bigNumber != 0) {
      // Inline function 'kotlin.js.unsafeCast' call
      var chunk = Number(bigNumber & MASK);
      hashCode = imul(31, hashCode) + chunk | 0;
      bigNumber = bigNumber >> shiftNumber;
    }
    return imul(hashCode, signum);
  }
  function getSymbolHashCode(value) {
    var hashCodeMap = symbolIsSharable(value) ? getSymbolMap() : getSymbolWeakMap();
    var cachedHashCode = hashCodeMap.get(value);
    if (cachedHashCode !== VOID)
      return cachedHashCode;
    var hash = calculateRandomHash();
    hashCodeMap.set(value, hash);
    return hash;
  }
  function symbolIsSharable(symbol) {
    return Symbol.keyFor(symbol) != VOID;
  }
  function getSymbolMap() {
    if (symbolMap === VOID) {
      symbolMap = new Map();
    }
    return symbolMap;
  }
  function getSymbolWeakMap() {
    if (symbolWeakMap === VOID) {
      symbolWeakMap = new WeakMap();
    }
    return symbolWeakMap;
  }
  var symbolMap;
  var symbolWeakMap;
  function equals(obj1, obj2) {
    if (obj1 == null) {
      return obj2 == null;
    }
    if (obj2 == null) {
      return false;
    }
    if (typeof obj1 === 'object' && typeof obj1.equals === 'function') {
      return obj1.equals(obj2);
    }
    if (obj1 !== obj1) {
      return obj2 !== obj2;
    }
    if (typeof obj1 === 'number' && typeof obj2 === 'number') {
      var tmp;
      if (obj1 === obj2) {
        var tmp_0;
        if (obj1 !== 0) {
          tmp_0 = true;
        } else {
          // Inline function 'kotlin.js.asDynamic' call
          var tmp_1 = 1 / obj1;
          // Inline function 'kotlin.js.asDynamic' call
          tmp_0 = tmp_1 === 1 / obj2;
        }
        tmp = tmp_0;
      } else {
        tmp = false;
      }
      return tmp;
    }
    return obj1 === obj2;
  }
  function unboxIntrinsic(x) {
    var message = 'Should be lowered';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  function captureStack(instance, constructorFunction) {
    if (Error.captureStackTrace != null) {
      Error.captureStackTrace(instance, constructorFunction);
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      instance.stack = (new Error()).stack;
    }
  }
  function protoOf(constructor) {
    return constructor.prototype;
  }
  function extendThrowable(this_, message, cause) {
    Error.call(this_);
    setPropertiesToThrowableInstance(this_, message, cause);
  }
  function setPropertiesToThrowableInstance(this_, message, cause) {
    var errorInfo = calculateErrorInfo(Object.getPrototypeOf(this_));
    if ((errorInfo & 1) === 0) {
      var tmp;
      if (message == null) {
        var tmp_0;
        if (!(message === null)) {
          var tmp1_elvis_lhs = cause == null ? null : cause.toString();
          tmp_0 = tmp1_elvis_lhs == null ? VOID : tmp1_elvis_lhs;
        } else {
          tmp_0 = VOID;
        }
        tmp = tmp_0;
      } else {
        tmp = message;
      }
      this_.message = tmp;
    }
    if ((errorInfo & 2) === 0) {
      this_.cause = cause;
    }
    this_.name = Object.getPrototypeOf(this_).constructor.name;
  }
  function ensureNotNull(v) {
    var tmp;
    if (v == null) {
      THROW_NPE();
    } else {
      tmp = v;
    }
    return tmp;
  }
  function THROW_NPE() {
    throw NullPointerException_init_$Create$();
  }
  function noWhenBranchMatchedException() {
    throw NoWhenBranchMatchedException_init_$Create$();
  }
  function THROW_CCE() {
    throw ClassCastException_init_$Create$();
  }
  function THROW_IAE(msg) {
    throw IllegalArgumentException_init_$Create$_0(msg);
  }
  function get_ZERO() {
    _init_properties_longJs_kt__elc2w5();
    return ZERO;
  }
  var ZERO;
  function get_ONE() {
    _init_properties_longJs_kt__elc2w5();
    return ONE;
  }
  var ONE;
  function get_NEG_ONE() {
    _init_properties_longJs_kt__elc2w5();
    return NEG_ONE;
  }
  var NEG_ONE;
  function get_MAX_VALUE() {
    _init_properties_longJs_kt__elc2w5();
    return MAX_VALUE;
  }
  var MAX_VALUE;
  function get_MIN_VALUE() {
    _init_properties_longJs_kt__elc2w5();
    return MIN_VALUE;
  }
  var MIN_VALUE;
  function get_TWO_PWR_24_() {
    _init_properties_longJs_kt__elc2w5();
    return TWO_PWR_24_;
  }
  var TWO_PWR_24_;
  function compare(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    if (equalsLong(_this__u8e3s4, other)) {
      return 0;
    }
    var thisNeg = isNegative(_this__u8e3s4);
    var otherNeg = isNegative(other);
    return thisNeg && !otherNeg ? -1 : !thisNeg && otherNeg ? 1 : isNegative(subtract(_this__u8e3s4, other)) ? -1 : 1;
  }
  function add(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    var a48 = _this__u8e3s4.y_1 >>> 16 | 0;
    var a32 = _this__u8e3s4.y_1 & 65535;
    var a16 = _this__u8e3s4.x_1 >>> 16 | 0;
    var a00 = _this__u8e3s4.x_1 & 65535;
    var b48 = other.y_1 >>> 16 | 0;
    var b32 = other.y_1 & 65535;
    var b16 = other.x_1 >>> 16 | 0;
    var b00 = other.x_1 & 65535;
    var c48 = 0;
    var c32 = 0;
    var c16 = 0;
    var c00 = 0;
    c00 = c00 + (a00 + b00 | 0) | 0;
    c16 = c16 + (c00 >>> 16 | 0) | 0;
    c00 = c00 & 65535;
    c16 = c16 + (a16 + b16 | 0) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c32 = c32 + (a32 + b32 | 0) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c48 = c48 + (a48 + b48 | 0) | 0;
    c48 = c48 & 65535;
    return new Long(c16 << 16 | c00, c48 << 16 | c32);
  }
  function subtract(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    return add(_this__u8e3s4, other.d1());
  }
  function multiply(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    if (isZero(_this__u8e3s4)) {
      return get_ZERO();
    } else if (isZero(other)) {
      return get_ZERO();
    }
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      return isOdd(other) ? get_MIN_VALUE() : get_ZERO();
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return isOdd(_this__u8e3s4) ? get_MIN_VALUE() : get_ZERO();
    }
    if (isNegative(_this__u8e3s4)) {
      var tmp;
      if (isNegative(other)) {
        tmp = multiply(negate(_this__u8e3s4), negate(other));
      } else {
        tmp = negate(multiply(negate(_this__u8e3s4), other));
      }
      return tmp;
    } else if (isNegative(other)) {
      return negate(multiply(_this__u8e3s4, negate(other)));
    }
    if (lessThan(_this__u8e3s4, get_TWO_PWR_24_()) && lessThan(other, get_TWO_PWR_24_())) {
      return fromNumber(toNumber(_this__u8e3s4) * toNumber(other));
    }
    var a48 = _this__u8e3s4.y_1 >>> 16 | 0;
    var a32 = _this__u8e3s4.y_1 & 65535;
    var a16 = _this__u8e3s4.x_1 >>> 16 | 0;
    var a00 = _this__u8e3s4.x_1 & 65535;
    var b48 = other.y_1 >>> 16 | 0;
    var b32 = other.y_1 & 65535;
    var b16 = other.x_1 >>> 16 | 0;
    var b00 = other.x_1 & 65535;
    var c48 = 0;
    var c32 = 0;
    var c16 = 0;
    var c00 = 0;
    c00 = c00 + imul(a00, b00) | 0;
    c16 = c16 + (c00 >>> 16 | 0) | 0;
    c00 = c00 & 65535;
    c16 = c16 + imul(a16, b00) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c16 = c16 + imul(a00, b16) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c32 = c32 + imul(a32, b00) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c32 = c32 + imul(a16, b16) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c32 = c32 + imul(a00, b32) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c48 = c48 + (((imul(a48, b00) + imul(a32, b16) | 0) + imul(a16, b32) | 0) + imul(a00, b48) | 0) | 0;
    c48 = c48 & 65535;
    return new Long(c16 << 16 | c00, c48 << 16 | c32);
  }
  function divide(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    if (isZero(other)) {
      throw Exception_init_$Create$_0('division by zero');
    } else if (isZero(_this__u8e3s4)) {
      return get_ZERO();
    }
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      if (equalsLong(other, get_ONE()) || equalsLong(other, get_NEG_ONE())) {
        return get_MIN_VALUE();
      } else if (equalsLong(other, get_MIN_VALUE())) {
        return get_ONE();
      } else {
        var halfThis = shiftRight(_this__u8e3s4, 1);
        var approx = shiftLeft(halfThis.c1(other), 1);
        if (equalsLong(approx, get_ZERO())) {
          return isNegative(other) ? get_ONE() : get_NEG_ONE();
        } else {
          var rem = subtract(_this__u8e3s4, multiply(other, approx));
          return add(approx, rem.c1(other));
        }
      }
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return get_ZERO();
    }
    if (isNegative(_this__u8e3s4)) {
      var tmp;
      if (isNegative(other)) {
        tmp = negate(_this__u8e3s4).c1(negate(other));
      } else {
        tmp = negate(negate(_this__u8e3s4).c1(other));
      }
      return tmp;
    } else if (isNegative(other)) {
      return negate(_this__u8e3s4.c1(negate(other)));
    }
    var res = get_ZERO();
    var rem_0 = _this__u8e3s4;
    while (greaterThanOrEqual(rem_0, other)) {
      var approxDouble = toNumber(rem_0) / toNumber(other);
      var approx2 = Math.max(1.0, Math.floor(approxDouble));
      var log2 = Math.ceil(Math.log(approx2) / Math.LN2);
      var delta = log2 <= 48 ? 1.0 : Math.pow(2.0, log2 - 48);
      var approxRes = fromNumber(approx2);
      var approxRem = multiply(approxRes, other);
      while (isNegative(approxRem) || greaterThan(approxRem, rem_0)) {
        approx2 = approx2 - delta;
        approxRes = fromNumber(approx2);
        approxRem = multiply(approxRes, other);
      }
      if (isZero(approxRes)) {
        approxRes = get_ONE();
      }
      res = add(res, approxRes);
      rem_0 = subtract(rem_0, approxRem);
    }
    return res;
  }
  function shiftLeft(_this__u8e3s4, numBits) {
    _init_properties_longJs_kt__elc2w5();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.x_1 << numBits_0, _this__u8e3s4.y_1 << numBits_0 | (_this__u8e3s4.x_1 >>> (32 - numBits_0 | 0) | 0));
      } else {
        return new Long(0, _this__u8e3s4.x_1 << (numBits_0 - 32 | 0));
      }
    }
  }
  function shiftRight(_this__u8e3s4, numBits) {
    _init_properties_longJs_kt__elc2w5();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.x_1 >>> numBits_0 | 0 | _this__u8e3s4.y_1 << (32 - numBits_0 | 0), _this__u8e3s4.y_1 >> numBits_0);
      } else {
        return new Long(_this__u8e3s4.y_1 >> (numBits_0 - 32 | 0), _this__u8e3s4.y_1 >= 0 ? 0 : -1);
      }
    }
  }
  function toNumber(_this__u8e3s4) {
    _init_properties_longJs_kt__elc2w5();
    return _this__u8e3s4.y_1 * 4.294967296E9 + getLowBitsUnsigned(_this__u8e3s4);
  }
  function toStringImpl(_this__u8e3s4, radix) {
    _init_properties_longJs_kt__elc2w5();
    if (radix < 2 || 36 < radix) {
      throw Exception_init_$Create$_0('radix out of range: ' + radix);
    }
    if (isZero(_this__u8e3s4)) {
      return '0';
    }
    if (isNegative(_this__u8e3s4)) {
      if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
        var radixLong = fromInt(radix);
        var div = _this__u8e3s4.c1(radixLong);
        var rem = subtract(multiply(div, radixLong), _this__u8e3s4).f1();
        var tmp = toStringImpl(div, radix);
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        return tmp + rem.toString(radix);
      } else {
        return '-' + toStringImpl(negate(_this__u8e3s4), radix);
      }
    }
    var digitsPerTime = radix === 2 ? 31 : radix <= 10 ? 9 : radix <= 21 ? 7 : radix <= 35 ? 6 : 5;
    var radixToPower = fromNumber(Math.pow(radix, digitsPerTime));
    var rem_0 = _this__u8e3s4;
    var result = '';
    while (true) {
      var remDiv = rem_0.c1(radixToPower);
      var intval = subtract(rem_0, multiply(remDiv, radixToPower)).f1();
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var digits = intval.toString(radix);
      rem_0 = remDiv;
      if (isZero(rem_0)) {
        return digits + result;
      } else {
        while (digits.length < digitsPerTime) {
          digits = '0' + digits;
        }
        result = digits + result;
      }
    }
  }
  function equalsLong(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    return _this__u8e3s4.y_1 === other.y_1 && _this__u8e3s4.x_1 === other.x_1;
  }
  function hashCode_0(l) {
    _init_properties_longJs_kt__elc2w5();
    return l.x_1 ^ l.y_1;
  }
  function fromInt(value) {
    _init_properties_longJs_kt__elc2w5();
    return new Long(value, value < 0 ? -1 : 0);
  }
  function isNegative(_this__u8e3s4) {
    _init_properties_longJs_kt__elc2w5();
    return _this__u8e3s4.y_1 < 0;
  }
  function isZero(_this__u8e3s4) {
    _init_properties_longJs_kt__elc2w5();
    return _this__u8e3s4.y_1 === 0 && _this__u8e3s4.x_1 === 0;
  }
  function isOdd(_this__u8e3s4) {
    _init_properties_longJs_kt__elc2w5();
    return (_this__u8e3s4.x_1 & 1) === 1;
  }
  function negate(_this__u8e3s4) {
    _init_properties_longJs_kt__elc2w5();
    return _this__u8e3s4.d1();
  }
  function lessThan(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    return compare(_this__u8e3s4, other) < 0;
  }
  function fromNumber(value) {
    _init_properties_longJs_kt__elc2w5();
    if (isNaN_0(value)) {
      return get_ZERO();
    } else if (value <= -9.223372036854776E18) {
      return get_MIN_VALUE();
    } else if (value + 1 >= 9.223372036854776E18) {
      return get_MAX_VALUE();
    } else if (value < 0) {
      return negate(fromNumber(-value));
    } else {
      var twoPwr32 = 4.294967296E9;
      // Inline function 'kotlin.js.jsBitwiseOr' call
      var tmp = value % twoPwr32 | 0;
      // Inline function 'kotlin.js.jsBitwiseOr' call
      var tmp$ret$1 = value / twoPwr32 | 0;
      return new Long(tmp, tmp$ret$1);
    }
  }
  function greaterThan(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    return compare(_this__u8e3s4, other) > 0;
  }
  function greaterThanOrEqual(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    return compare(_this__u8e3s4, other) >= 0;
  }
  function getLowBitsUnsigned(_this__u8e3s4) {
    _init_properties_longJs_kt__elc2w5();
    return _this__u8e3s4.x_1 >= 0 ? _this__u8e3s4.x_1 : 4.294967296E9 + _this__u8e3s4.x_1;
  }
  var properties_initialized_longJs_kt_4syf89;
  function _init_properties_longJs_kt__elc2w5() {
    if (!properties_initialized_longJs_kt_4syf89) {
      properties_initialized_longJs_kt_4syf89 = true;
      ZERO = fromInt(0);
      ONE = fromInt(1);
      NEG_ONE = fromInt(-1);
      MAX_VALUE = new Long(-1, 2147483647);
      MIN_VALUE = new Long(0, -2147483648);
      TWO_PWR_24_ = fromInt(16777216);
    }
  }
  function createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity) {
    var undef = VOID;
    var iid = kind === 'interface' ? generateInterfaceId() : VOID;
    return {kind: kind, simpleName: name, associatedObjectKey: associatedObjectKey, associatedObjects: associatedObjects, suspendArity: suspendArity, $kClass$: undef, defaultConstructor: defaultConstructor, iid: iid};
  }
  function generateInterfaceId() {
    if (globalInterfaceId === VOID) {
      globalInterfaceId = 0;
    }
    // Inline function 'kotlin.js.unsafeCast' call
    globalInterfaceId = globalInterfaceId + 1 | 0;
    // Inline function 'kotlin.js.unsafeCast' call
    return globalInterfaceId;
  }
  var globalInterfaceId;
  function initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    if (!(parent == null)) {
      ctor.prototype = Object.create(parent.prototype);
      ctor.prototype.constructor = ctor;
    }
    var metadata = createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity);
    ctor.$metadata$ = metadata;
    if (!(interfaces == null)) {
      var receiver = !equals(metadata.iid, VOID) ? ctor : ctor.prototype;
      receiver.$imask$ = implement(interfaces);
    }
  }
  function initMetadataForClass(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'class';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForObject(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'object';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForInterface(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'interface';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForLambda(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Lambda', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForCoroutine(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Coroutine', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForFunctionReference(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'FunctionReference', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForCompanion(ctor, parent, interfaces, suspendArity) {
    initMetadataForObject(ctor, 'Companion', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function numberToInt(a) {
    var tmp;
    if (a instanceof Long) {
      tmp = a.f1();
    } else {
      tmp = doubleToInt(a);
    }
    return tmp;
  }
  function doubleToInt(a) {
    var tmp;
    if (a > 2147483647) {
      tmp = 2147483647;
    } else if (a < -2147483648) {
      tmp = -2147483648;
    } else {
      // Inline function 'kotlin.js.jsBitwiseOr' call
      tmp = a | 0;
    }
    return tmp;
  }
  function toLong(a) {
    return fromInt(a);
  }
  function isArrayish(o) {
    return isJsArray(o) || isView(o);
  }
  function isJsArray(obj) {
    // Inline function 'kotlin.js.unsafeCast' call
    return Array.isArray(obj);
  }
  function isInterface(obj, iface) {
    return isInterfaceImpl(obj, iface.$metadata$.iid);
  }
  function isInterfaceImpl(obj, iface) {
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp0_elvis_lhs = obj.$imask$;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var mask = tmp;
    return isBitSet(mask, iface);
  }
  function isCharSequence(value) {
    return typeof value === 'string' || isInterface(value, CharSequence);
  }
  function calculateErrorInfo(proto) {
    var tmp0_safe_receiver = proto.constructor;
    var metadata = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.$metadata$;
    var tmp2_safe_receiver = metadata == null ? null : metadata.errorInfo;
    if (tmp2_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp2_safe_receiver;
    }
    var result = 0;
    if (hasProp(proto, 'message'))
      result = result | 1;
    if (hasProp(proto, 'cause'))
      result = result | 2;
    if (!(result === 3)) {
      var parentProto = getPrototypeOf(proto);
      if (parentProto != Error.prototype) {
        result = result | calculateErrorInfo(parentProto);
      }
    }
    if (!(metadata == null)) {
      metadata.errorInfo = result;
    }
    return result;
  }
  function hasProp(proto, propName) {
    return proto.hasOwnProperty(propName);
  }
  function getPrototypeOf(obj) {
    return Object.getPrototypeOf(obj);
  }
  function get_VOID() {
    _init_properties_void_kt__3zg9as();
    return VOID;
  }
  var VOID;
  var properties_initialized_void_kt_e4ret2;
  function _init_properties_void_kt__3zg9as() {
    if (!properties_initialized_void_kt_e4ret2) {
      properties_initialized_void_kt_e4ret2 = true;
      VOID = void 0;
    }
  }
  function asList(_this__u8e3s4) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return new ArrayList(_this__u8e3s4);
  }
  function copyOf(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return fillFrom(_this__u8e3s4, new Int32Array(newSize));
  }
  function copyOf_0(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return arrayCopyResize(_this__u8e3s4, newSize, null);
  }
  function isNaN_0(_this__u8e3s4) {
    return !(_this__u8e3s4 === _this__u8e3s4);
  }
  function isFinite(_this__u8e3s4) {
    return !isInfinite(_this__u8e3s4) && !isNaN_0(_this__u8e3s4);
  }
  function isInfinite(_this__u8e3s4) {
    return _this__u8e3s4 === Infinity || _this__u8e3s4 === -Infinity;
  }
  function takeHighestOneBit(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4 === 0) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.countLeadingZeroBits' call
      tmp = 1 << (31 - clz32(_this__u8e3s4) | 0);
    }
    return tmp;
  }
  function Unit() {
  }
  protoOf(Unit).toString = function () {
    return 'kotlin.Unit';
  };
  var Unit_instance;
  function Unit_getInstance() {
    return Unit_instance;
  }
  function collectionToArray(collection) {
    return collectionToArrayCommonImpl(collection);
  }
  function mapCapacity(expectedSize) {
    return expectedSize;
  }
  function copyToArray(collection) {
    var tmp;
    // Inline function 'kotlin.js.asDynamic' call
    if (collection.toArray !== undefined) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = collection.toArray();
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = collectionToArray(collection);
    }
    return tmp;
  }
  function setOf(element) {
    return hashSetOf([element]);
  }
  function AbstractMutableCollection() {
    AbstractCollection.call(this);
  }
  protoOf(AbstractMutableCollection).toJSON = function () {
    return this.toArray();
  };
  protoOf(AbstractMutableCollection).h1 = function () {
  };
  function IteratorImpl($outer) {
    this.k1_1 = $outer;
    this.i1_1 = 0;
    this.j1_1 = -1;
  }
  protoOf(IteratorImpl).f = function () {
    return this.i1_1 < this.k1_1.h();
  };
  protoOf(IteratorImpl).g = function () {
    if (!this.f())
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.i1_1;
    this.i1_1 = _unary__edvuaz + 1 | 0;
    tmp.j1_1 = _unary__edvuaz;
    return this.k1_1.k(this.j1_1);
  };
  function AbstractMutableList() {
    AbstractMutableCollection.call(this);
    this.l1_1 = 0;
  }
  protoOf(AbstractMutableList).c = function (element) {
    this.h1();
    this.m1(this.h(), element);
    return true;
  };
  protoOf(AbstractMutableList).e = function () {
    return new IteratorImpl(this);
  };
  protoOf(AbstractMutableList).j = function (element) {
    return this.n1(element) >= 0;
  };
  protoOf(AbstractMutableList).n1 = function (element) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var index = 0;
      var _iterator__ex2g4s = this.e();
      while (_iterator__ex2g4s.f()) {
        var item = _iterator__ex2g4s.g();
        if (equals(item, element)) {
          tmp$ret$1 = index;
          break $l$block;
        }
        index = index + 1 | 0;
      }
      tmp$ret$1 = -1;
    }
    return tmp$ret$1;
  };
  protoOf(AbstractMutableList).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtList) : false))
      return false;
    return Companion_instance_3.p1(this, other);
  };
  protoOf(AbstractMutableList).hashCode = function () {
    return Companion_instance_3.q1(this);
  };
  function AbstractMutableMap() {
    AbstractMap.call(this);
    this.t1_1 = null;
    this.u1_1 = null;
  }
  function AbstractMutableSet() {
    AbstractMutableCollection.call(this);
  }
  protoOf(AbstractMutableSet).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtSet) : false))
      return false;
    return Companion_instance_5.z1(this, other);
  };
  protoOf(AbstractMutableSet).hashCode = function () {
    return Companion_instance_5.a2(this);
  };
  function arrayOfUninitializedElements(capacity) {
    // Inline function 'kotlin.require' call
    if (!(capacity >= 0)) {
      var message = 'capacity must be non-negative.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    // Inline function 'kotlin.arrayOfNulls' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return Array(capacity);
  }
  function resetRange(_this__u8e3s4, fromIndex, toIndex) {
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(null, fromIndex, toIndex);
  }
  function copyOfUninitializedElements(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return copyOf_0(_this__u8e3s4, newSize);
  }
  function Companion_1() {
    Companion_instance_1 = this;
    var tmp = this;
    // Inline function 'kotlin.also' call
    var this_0 = ArrayList_init_$Create$_0(0);
    this_0.d2_1 = true;
    tmp.e2_1 = this_0;
  }
  var Companion_instance_1;
  function Companion_getInstance_1() {
    if (Companion_instance_1 == null)
      new Companion_1();
    return Companion_instance_1;
  }
  function ArrayList_init_$Init$($this) {
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    ArrayList.call($this, tmp$ret$0);
    return $this;
  }
  function ArrayList_init_$Create$() {
    return ArrayList_init_$Init$(objectCreate(protoOf(ArrayList)));
  }
  function ArrayList_init_$Init$_0(initialCapacity, $this) {
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    ArrayList.call($this, tmp$ret$0);
    // Inline function 'kotlin.require' call
    if (!(initialCapacity >= 0)) {
      var message = 'Negative initial capacity: ' + initialCapacity;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return $this;
  }
  function ArrayList_init_$Create$_0(initialCapacity) {
    return ArrayList_init_$Init$_0(initialCapacity, objectCreate(protoOf(ArrayList)));
  }
  function rangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    Companion_instance_3.f2(index, $this.h());
    return index;
  }
  function insertionRangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    Companion_instance_3.g2(index, $this.h());
    return index;
  }
  function ArrayList(array) {
    Companion_getInstance_1();
    AbstractMutableList.call(this);
    this.c2_1 = array;
    this.d2_1 = false;
  }
  protoOf(ArrayList).h = function () {
    return this.c2_1.length;
  };
  protoOf(ArrayList).k = function (index) {
    var tmp = this.c2_1[rangeCheck(this, index)];
    return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
  };
  protoOf(ArrayList).c = function (element) {
    this.h1();
    // Inline function 'kotlin.js.asDynamic' call
    this.c2_1.push(element);
    this.l1_1 = this.l1_1 + 1 | 0;
    return true;
  };
  protoOf(ArrayList).m1 = function (index, element) {
    this.h1();
    // Inline function 'kotlin.js.asDynamic' call
    this.c2_1.splice(insertionRangeCheck(this, index), 0, element);
    this.l1_1 = this.l1_1 + 1 | 0;
  };
  protoOf(ArrayList).n1 = function (element) {
    return indexOf(this.c2_1, element);
  };
  protoOf(ArrayList).toString = function () {
    return arrayToString(this.c2_1);
  };
  protoOf(ArrayList).h2 = function () {
    return [].slice.call(this.c2_1);
  };
  protoOf(ArrayList).toArray = function () {
    return this.h2();
  };
  protoOf(ArrayList).h1 = function () {
    if (this.d2_1)
      throw UnsupportedOperationException_init_$Create$();
  };
  function HashMap_init_$Init$(internalMap, $this) {
    AbstractMutableMap.call($this);
    HashMap.call($this);
    $this.m2_1 = internalMap;
    return $this;
  }
  function HashMap_init_$Init$_0($this) {
    HashMap_init_$Init$(InternalHashMap_init_$Create$(), $this);
    return $this;
  }
  function HashMap_init_$Create$() {
    return HashMap_init_$Init$_0(objectCreate(protoOf(HashMap)));
  }
  function HashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
    HashMap_init_$Init$(InternalHashMap_init_$Create$_0(initialCapacity, loadFactor), $this);
    return $this;
  }
  function HashMap_init_$Init$_2(initialCapacity, $this) {
    HashMap_init_$Init$_1(initialCapacity, 1.0, $this);
    return $this;
  }
  protoOf(HashMap).o = function (key) {
    return this.m2_1.o2(key);
  };
  protoOf(HashMap).q = function () {
    var tmp0_elvis_lhs = this.n2_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = new HashMapEntrySet(this.m2_1);
      this.n2_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(HashMap).p = function (key) {
    return this.m2_1.p(key);
  };
  protoOf(HashMap).v1 = function (key, value) {
    return this.m2_1.v1(key, value);
  };
  protoOf(HashMap).h = function () {
    return this.m2_1.h();
  };
  function HashMap() {
    this.n2_1 = null;
  }
  function HashMapEntrySet(backing) {
    HashMapEntrySetBase.call(this, backing);
  }
  protoOf(HashMapEntrySet).e = function () {
    return this.q2_1.r2();
  };
  function HashMapEntrySetBase(backing) {
    AbstractMutableSet.call(this);
    this.q2_1 = backing;
  }
  protoOf(HashMapEntrySetBase).h = function () {
    return this.q2_1.h();
  };
  protoOf(HashMapEntrySetBase).i = function () {
    return this.q2_1.h() === 0;
  };
  protoOf(HashMapEntrySetBase).s2 = function (element) {
    return this.q2_1.u2(element);
  };
  protoOf(HashMapEntrySetBase).j = function (element) {
    if (!(!(element == null) ? isInterface(element, Entry) : false))
      return false;
    return this.s2((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
  };
  protoOf(HashMapEntrySetBase).t2 = function (element) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapEntrySetBase).c = function (element) {
    return this.t2((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
  };
  protoOf(HashMapEntrySetBase).l = function (elements) {
    return this.q2_1.v2(elements);
  };
  function HashSet_init_$Init$(map, $this) {
    AbstractMutableSet.call($this);
    HashSet.call($this);
    $this.w2_1 = map;
    return $this;
  }
  function HashSet_init_$Init$_0($this) {
    HashSet_init_$Init$(InternalHashMap_init_$Create$(), $this);
    return $this;
  }
  function HashSet_init_$Create$() {
    return HashSet_init_$Init$_0(objectCreate(protoOf(HashSet)));
  }
  function HashSet_init_$Init$_1(initialCapacity, loadFactor, $this) {
    HashSet_init_$Init$(InternalHashMap_init_$Create$_0(initialCapacity, loadFactor), $this);
    return $this;
  }
  function HashSet_init_$Init$_2(initialCapacity, $this) {
    HashSet_init_$Init$_1(initialCapacity, 1.0, $this);
    return $this;
  }
  function HashSet_init_$Create$_0(initialCapacity) {
    return HashSet_init_$Init$_2(initialCapacity, objectCreate(protoOf(HashSet)));
  }
  protoOf(HashSet).c = function (element) {
    return this.w2_1.v1(element, true) == null;
  };
  protoOf(HashSet).j = function (element) {
    return this.w2_1.o2(element);
  };
  protoOf(HashSet).i = function () {
    return this.w2_1.h() === 0;
  };
  protoOf(HashSet).e = function () {
    return this.w2_1.x2();
  };
  protoOf(HashSet).h = function () {
    return this.w2_1.h();
  };
  function HashSet() {
  }
  function computeHashSize($this, capacity) {
    return takeHighestOneBit(imul(coerceAtLeast_0(capacity, 1), 3));
  }
  function computeShift($this, hashSize) {
    // Inline function 'kotlin.countLeadingZeroBits' call
    return clz32(hashSize) + 1 | 0;
  }
  function checkForComodification($this) {
    if (!($this.i3_1.f3_1 === $this.k3_1))
      throw ConcurrentModificationException_init_$Create$_0('The backing map has been modified after this entry was obtained.');
  }
  function InternalHashMap_init_$Init$($this) {
    InternalHashMap_init_$Init$_0(8, $this);
    return $this;
  }
  function InternalHashMap_init_$Create$() {
    return InternalHashMap_init_$Init$(objectCreate(protoOf(InternalHashMap)));
  }
  function InternalHashMap_init_$Init$_0(initialCapacity, $this) {
    InternalHashMap.call($this, arrayOfUninitializedElements(initialCapacity), null, new Int32Array(initialCapacity), new Int32Array(computeHashSize(Companion_instance_2, initialCapacity)), 2, 0);
    return $this;
  }
  function InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
    InternalHashMap_init_$Init$_0(initialCapacity, $this);
    // Inline function 'kotlin.require' call
    if (!(loadFactor > 0)) {
      var message = 'Non-positive load factor: ' + loadFactor;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return $this;
  }
  function InternalHashMap_init_$Create$_0(initialCapacity, loadFactor) {
    return InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, objectCreate(protoOf(InternalHashMap)));
  }
  function _get_capacity__a9k9f3($this) {
    return $this.y2_1.length;
  }
  function _get_hashSize__tftcho($this) {
    return $this.b3_1.length;
  }
  function registerModification($this) {
    $this.f3_1 = $this.f3_1 + 1 | 0;
  }
  function ensureExtraCapacity($this, n) {
    if (shouldCompact($this, n)) {
      compact($this, true);
    } else {
      ensureCapacity($this, $this.d3_1 + n | 0);
    }
  }
  function shouldCompact($this, extraCapacity) {
    var spareCapacity = _get_capacity__a9k9f3($this) - $this.d3_1 | 0;
    var gaps = $this.d3_1 - $this.h() | 0;
    return spareCapacity < extraCapacity && (gaps + spareCapacity | 0) >= extraCapacity && gaps >= (_get_capacity__a9k9f3($this) / 4 | 0);
  }
  function ensureCapacity($this, minCapacity) {
    if (minCapacity < 0)
      throw RuntimeException_init_$Create$_0('too many elements');
    if (minCapacity > _get_capacity__a9k9f3($this)) {
      var newSize = Companion_instance_3.l3(_get_capacity__a9k9f3($this), minCapacity);
      $this.y2_1 = copyOfUninitializedElements($this.y2_1, newSize);
      var tmp = $this;
      var tmp0_safe_receiver = $this.z2_1;
      tmp.z2_1 = tmp0_safe_receiver == null ? null : copyOfUninitializedElements(tmp0_safe_receiver, newSize);
      $this.a3_1 = copyOf($this.a3_1, newSize);
      var newHashSize = computeHashSize(Companion_instance_2, newSize);
      if (newHashSize > _get_hashSize__tftcho($this)) {
        rehash($this, newHashSize);
      }
    }
  }
  function allocateValuesArray($this) {
    var curValuesArray = $this.z2_1;
    if (!(curValuesArray == null))
      return curValuesArray;
    var newValuesArray = arrayOfUninitializedElements(_get_capacity__a9k9f3($this));
    $this.z2_1 = newValuesArray;
    return newValuesArray;
  }
  function hash($this, key) {
    return key == null ? 0 : imul(hashCode(key), -1640531527) >>> $this.e3_1 | 0;
  }
  function compact($this, updateHashArray) {
    var i = 0;
    var j = 0;
    var valuesArray = $this.z2_1;
    while (i < $this.d3_1) {
      var hash = $this.a3_1[i];
      if (hash >= 0) {
        $this.y2_1[j] = $this.y2_1[i];
        if (!(valuesArray == null)) {
          valuesArray[j] = valuesArray[i];
        }
        if (updateHashArray) {
          $this.a3_1[j] = hash;
          $this.b3_1[hash] = j + 1 | 0;
        }
        j = j + 1 | 0;
      }
      i = i + 1 | 0;
    }
    resetRange($this.y2_1, j, $this.d3_1);
    if (valuesArray == null)
      null;
    else {
      resetRange(valuesArray, j, $this.d3_1);
    }
    $this.d3_1 = j;
  }
  function rehash($this, newHashSize) {
    registerModification($this);
    if ($this.d3_1 > $this.g3_1) {
      compact($this, false);
    }
    $this.b3_1 = new Int32Array(newHashSize);
    $this.e3_1 = computeShift(Companion_instance_2, newHashSize);
    var i = 0;
    while (i < $this.d3_1) {
      var _unary__edvuaz = i;
      i = _unary__edvuaz + 1 | 0;
      if (!putRehash($this, _unary__edvuaz)) {
        throw IllegalStateException_init_$Create$_0('This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?');
      }
    }
  }
  function putRehash($this, i) {
    var hash_0 = hash($this, $this.y2_1[i]);
    var probesLeft = $this.c3_1;
    while (true) {
      var index = $this.b3_1[hash_0];
      if (index === 0) {
        $this.b3_1[hash_0] = i + 1 | 0;
        $this.a3_1[i] = hash_0;
        return true;
      }
      probesLeft = probesLeft - 1 | 0;
      if (probesLeft < 0)
        return false;
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
  function findKey($this, key) {
    var hash_0 = hash($this, key);
    var probesLeft = $this.c3_1;
    while (true) {
      var index = $this.b3_1[hash_0];
      if (index === 0)
        return -1;
      if (index > 0 && equals($this.y2_1[index - 1 | 0], key))
        return index - 1 | 0;
      probesLeft = probesLeft - 1 | 0;
      if (probesLeft < 0)
        return -1;
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
  function addKey($this, key) {
    $this.m3();
    retry: while (true) {
      var hash_0 = hash($this, key);
      var tentativeMaxProbeDistance = coerceAtMost(imul($this.c3_1, 2), _get_hashSize__tftcho($this) / 2 | 0);
      var probeDistance = 0;
      while (true) {
        var index = $this.b3_1[hash_0];
        if (index <= 0) {
          if ($this.d3_1 >= _get_capacity__a9k9f3($this)) {
            ensureExtraCapacity($this, 1);
            continue retry;
          }
          var _unary__edvuaz = $this.d3_1;
          $this.d3_1 = _unary__edvuaz + 1 | 0;
          var putIndex = _unary__edvuaz;
          $this.y2_1[putIndex] = key;
          $this.a3_1[putIndex] = hash_0;
          $this.b3_1[hash_0] = putIndex + 1 | 0;
          $this.g3_1 = $this.g3_1 + 1 | 0;
          registerModification($this);
          if (probeDistance > $this.c3_1)
            $this.c3_1 = probeDistance;
          return putIndex;
        }
        if (equals($this.y2_1[index - 1 | 0], key)) {
          return -index | 0;
        }
        probeDistance = probeDistance + 1 | 0;
        if (probeDistance > tentativeMaxProbeDistance) {
          rehash($this, imul(_get_hashSize__tftcho($this), 2));
          continue retry;
        }
        var _unary__edvuaz_0 = hash_0;
        hash_0 = _unary__edvuaz_0 - 1 | 0;
        if (_unary__edvuaz_0 === 0)
          hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
      }
    }
  }
  function contentEquals($this, other) {
    return $this.g3_1 === other.h() && $this.v2(other.q());
  }
  function Companion_2() {
    this.n3_1 = -1640531527;
    this.o3_1 = 8;
    this.p3_1 = 2;
    this.q3_1 = -1;
  }
  var Companion_instance_2;
  function Companion_getInstance_2() {
    return Companion_instance_2;
  }
  function Itr(map) {
    this.r3_1 = map;
    this.s3_1 = 0;
    this.t3_1 = -1;
    this.u3_1 = this.r3_1.f3_1;
    this.v3();
  }
  protoOf(Itr).v3 = function () {
    while (this.s3_1 < this.r3_1.d3_1 && this.r3_1.a3_1[this.s3_1] < 0) {
      this.s3_1 = this.s3_1 + 1 | 0;
    }
  };
  protoOf(Itr).f = function () {
    return this.s3_1 < this.r3_1.d3_1;
  };
  protoOf(Itr).w3 = function () {
    if (!(this.r3_1.f3_1 === this.u3_1))
      throw ConcurrentModificationException_init_$Create$();
  };
  function KeysItr(map) {
    Itr.call(this, map);
  }
  protoOf(KeysItr).g = function () {
    this.w3();
    if (this.s3_1 >= this.r3_1.d3_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.s3_1;
    this.s3_1 = _unary__edvuaz + 1 | 0;
    tmp.t3_1 = _unary__edvuaz;
    var result = this.r3_1.y2_1[this.t3_1];
    this.v3();
    return result;
  };
  function EntriesItr(map) {
    Itr.call(this, map);
  }
  protoOf(EntriesItr).g = function () {
    this.w3();
    if (this.s3_1 >= this.r3_1.d3_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.s3_1;
    this.s3_1 = _unary__edvuaz + 1 | 0;
    tmp.t3_1 = _unary__edvuaz;
    var result = new EntryRef(this.r3_1, this.t3_1);
    this.v3();
    return result;
  };
  protoOf(EntriesItr).f4 = function () {
    if (this.s3_1 >= this.r3_1.d3_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.s3_1;
    this.s3_1 = _unary__edvuaz + 1 | 0;
    tmp.t3_1 = _unary__edvuaz;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.r3_1.y2_1[this.t3_1];
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
    var tmp_0 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = ensureNotNull(this.r3_1.z2_1)[this.t3_1];
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode(tmp0_safe_receiver_0);
    var result = tmp_0 ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
    this.v3();
    return result;
  };
  protoOf(EntriesItr).g4 = function (sb) {
    if (this.s3_1 >= this.r3_1.d3_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.s3_1;
    this.s3_1 = _unary__edvuaz + 1 | 0;
    tmp.t3_1 = _unary__edvuaz;
    var key = this.r3_1.y2_1[this.t3_1];
    if (equals(key, this.r3_1))
      sb.j4('(this Map)');
    else
      sb.i4(key);
    sb.k4(_Char___init__impl__6a9atx(61));
    var value = ensureNotNull(this.r3_1.z2_1)[this.t3_1];
    if (equals(value, this.r3_1))
      sb.j4('(this Map)');
    else
      sb.i4(value);
    this.v3();
  };
  function EntryRef(map, index) {
    this.i3_1 = map;
    this.j3_1 = index;
    this.k3_1 = this.i3_1.f3_1;
  }
  protoOf(EntryRef).m = function () {
    checkForComodification(this);
    return this.i3_1.y2_1[this.j3_1];
  };
  protoOf(EntryRef).n = function () {
    checkForComodification(this);
    return ensureNotNull(this.i3_1.z2_1)[this.j3_1];
  };
  protoOf(EntryRef).equals = function (other) {
    var tmp;
    var tmp_0;
    if (!(other == null) ? isInterface(other, Entry) : false) {
      tmp_0 = equals(other.m(), this.m());
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = equals(other.n(), this.n());
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EntryRef).hashCode = function () {
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.m();
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
    var tmp = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = this.n();
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode(tmp0_safe_receiver_0);
    return tmp ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
  };
  protoOf(EntryRef).toString = function () {
    return toString_0(this.m()) + '=' + toString_0(this.n());
  };
  function InternalHashMap(keysArray, valuesArray, presenceArray, hashArray, maxProbeDistance, length) {
    this.y2_1 = keysArray;
    this.z2_1 = valuesArray;
    this.a3_1 = presenceArray;
    this.b3_1 = hashArray;
    this.c3_1 = maxProbeDistance;
    this.d3_1 = length;
    this.e3_1 = computeShift(Companion_instance_2, _get_hashSize__tftcho(this));
    this.f3_1 = 0;
    this.g3_1 = 0;
    this.h3_1 = false;
  }
  protoOf(InternalHashMap).h = function () {
    return this.g3_1;
  };
  protoOf(InternalHashMap).p = function (key) {
    var index = findKey(this, key);
    if (index < 0)
      return null;
    return ensureNotNull(this.z2_1)[index];
  };
  protoOf(InternalHashMap).o2 = function (key) {
    return findKey(this, key) >= 0;
  };
  protoOf(InternalHashMap).v1 = function (key, value) {
    var index = addKey(this, key);
    var valuesArray = allocateValuesArray(this);
    if (index < 0) {
      var oldValue = valuesArray[(-index | 0) - 1 | 0];
      valuesArray[(-index | 0) - 1 | 0] = value;
      return oldValue;
    } else {
      valuesArray[index] = value;
      return null;
    }
  };
  protoOf(InternalHashMap).equals = function (other) {
    var tmp;
    if (other === this) {
      tmp = true;
    } else {
      var tmp_0;
      if (!(other == null) ? isInterface(other, KtMap) : false) {
        tmp_0 = contentEquals(this, other);
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(InternalHashMap).hashCode = function () {
    var result = 0;
    var it = this.r2();
    while (it.f()) {
      result = result + it.f4() | 0;
    }
    return result;
  };
  protoOf(InternalHashMap).toString = function () {
    var sb = StringBuilder_init_$Create$(2 + imul(this.g3_1, 3) | 0);
    sb.j4('{');
    var i = 0;
    var it = this.r2();
    while (it.f()) {
      if (i > 0) {
        sb.j4(', ');
      }
      it.g4(sb);
      i = i + 1 | 0;
    }
    sb.j4('}');
    return sb.toString();
  };
  protoOf(InternalHashMap).m3 = function () {
    if (this.h3_1)
      throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(InternalHashMap).u2 = function (entry) {
    var index = findKey(this, entry.m());
    if (index < 0)
      return false;
    return equals(ensureNotNull(this.z2_1)[index], entry.n());
  };
  protoOf(InternalHashMap).l4 = function (entry) {
    return this.u2(isInterface(entry, Entry) ? entry : THROW_CCE());
  };
  protoOf(InternalHashMap).x2 = function () {
    return new KeysItr(this);
  };
  protoOf(InternalHashMap).r2 = function () {
    return new EntriesItr(this);
  };
  function InternalMap() {
  }
  function LinkedHashMap_init_$Init$($this) {
    HashMap_init_$Init$_0($this);
    LinkedHashMap.call($this);
    return $this;
  }
  function LinkedHashMap_init_$Create$() {
    return LinkedHashMap_init_$Init$(objectCreate(protoOf(LinkedHashMap)));
  }
  function LinkedHashMap_init_$Init$_0(initialCapacity, $this) {
    HashMap_init_$Init$_2(initialCapacity, $this);
    LinkedHashMap.call($this);
    return $this;
  }
  function LinkedHashMap_init_$Create$_0(initialCapacity) {
    return LinkedHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(LinkedHashMap)));
  }
  function LinkedHashMap() {
  }
  function LinkedHashSet_init_$Init$($this) {
    HashSet_init_$Init$_0($this);
    LinkedHashSet.call($this);
    return $this;
  }
  function LinkedHashSet_init_$Create$() {
    return LinkedHashSet_init_$Init$(objectCreate(protoOf(LinkedHashSet)));
  }
  function LinkedHashSet_init_$Init$_0(initialCapacity, loadFactor, $this) {
    HashSet_init_$Init$_1(initialCapacity, loadFactor, $this);
    LinkedHashSet.call($this);
    return $this;
  }
  function LinkedHashSet_init_$Init$_1(initialCapacity, $this) {
    LinkedHashSet_init_$Init$_0(initialCapacity, 1.0, $this);
    return $this;
  }
  function LinkedHashSet_init_$Create$_0(initialCapacity) {
    return LinkedHashSet_init_$Init$_1(initialCapacity, objectCreate(protoOf(LinkedHashSet)));
  }
  function LinkedHashSet() {
  }
  function Exception_init_$Init$($this) {
    extendThrowable($this);
    Exception.call($this);
    return $this;
  }
  function Exception_init_$Create$() {
    var tmp = Exception_init_$Init$(objectCreate(protoOf(Exception)));
    captureStack(tmp, Exception_init_$Create$);
    return tmp;
  }
  function Exception_init_$Init$_0(message, $this) {
    extendThrowable($this, message);
    Exception.call($this);
    return $this;
  }
  function Exception_init_$Create$_0(message) {
    var tmp = Exception_init_$Init$_0(message, objectCreate(protoOf(Exception)));
    captureStack(tmp, Exception_init_$Create$_0);
    return tmp;
  }
  function Exception() {
    captureStack(this, Exception);
  }
  function IllegalArgumentException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IllegalArgumentException.call($this);
    return $this;
  }
  function IllegalArgumentException_init_$Create$() {
    var tmp = IllegalArgumentException_init_$Init$(objectCreate(protoOf(IllegalArgumentException)));
    captureStack(tmp, IllegalArgumentException_init_$Create$);
    return tmp;
  }
  function IllegalArgumentException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IllegalArgumentException.call($this);
    return $this;
  }
  function IllegalArgumentException_init_$Create$_0(message) {
    var tmp = IllegalArgumentException_init_$Init$_0(message, objectCreate(protoOf(IllegalArgumentException)));
    captureStack(tmp, IllegalArgumentException_init_$Create$_0);
    return tmp;
  }
  function IllegalArgumentException() {
    captureStack(this, IllegalArgumentException);
  }
  function IllegalStateException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IllegalStateException.call($this);
    return $this;
  }
  function IllegalStateException_init_$Create$() {
    var tmp = IllegalStateException_init_$Init$(objectCreate(protoOf(IllegalStateException)));
    captureStack(tmp, IllegalStateException_init_$Create$);
    return tmp;
  }
  function IllegalStateException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IllegalStateException.call($this);
    return $this;
  }
  function IllegalStateException_init_$Create$_0(message) {
    var tmp = IllegalStateException_init_$Init$_0(message, objectCreate(protoOf(IllegalStateException)));
    captureStack(tmp, IllegalStateException_init_$Create$_0);
    return tmp;
  }
  function IllegalStateException() {
    captureStack(this, IllegalStateException);
  }
  function UnsupportedOperationException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    UnsupportedOperationException.call($this);
    return $this;
  }
  function UnsupportedOperationException_init_$Create$() {
    var tmp = UnsupportedOperationException_init_$Init$(objectCreate(protoOf(UnsupportedOperationException)));
    captureStack(tmp, UnsupportedOperationException_init_$Create$);
    return tmp;
  }
  function UnsupportedOperationException() {
    captureStack(this, UnsupportedOperationException);
  }
  function RuntimeException_init_$Init$($this) {
    Exception_init_$Init$($this);
    RuntimeException.call($this);
    return $this;
  }
  function RuntimeException_init_$Create$() {
    var tmp = RuntimeException_init_$Init$(objectCreate(protoOf(RuntimeException)));
    captureStack(tmp, RuntimeException_init_$Create$);
    return tmp;
  }
  function RuntimeException_init_$Init$_0(message, $this) {
    Exception_init_$Init$_0(message, $this);
    RuntimeException.call($this);
    return $this;
  }
  function RuntimeException_init_$Create$_0(message) {
    var tmp = RuntimeException_init_$Init$_0(message, objectCreate(protoOf(RuntimeException)));
    captureStack(tmp, RuntimeException_init_$Create$_0);
    return tmp;
  }
  function RuntimeException() {
    captureStack(this, RuntimeException);
  }
  function NoSuchElementException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NoSuchElementException.call($this);
    return $this;
  }
  function NoSuchElementException_init_$Create$() {
    var tmp = NoSuchElementException_init_$Init$(objectCreate(protoOf(NoSuchElementException)));
    captureStack(tmp, NoSuchElementException_init_$Create$);
    return tmp;
  }
  function NoSuchElementException() {
    captureStack(this, NoSuchElementException);
  }
  function IndexOutOfBoundsException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IndexOutOfBoundsException.call($this);
    return $this;
  }
  function IndexOutOfBoundsException_init_$Create$() {
    var tmp = IndexOutOfBoundsException_init_$Init$(objectCreate(protoOf(IndexOutOfBoundsException)));
    captureStack(tmp, IndexOutOfBoundsException_init_$Create$);
    return tmp;
  }
  function IndexOutOfBoundsException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IndexOutOfBoundsException.call($this);
    return $this;
  }
  function IndexOutOfBoundsException_init_$Create$_0(message) {
    var tmp = IndexOutOfBoundsException_init_$Init$_0(message, objectCreate(protoOf(IndexOutOfBoundsException)));
    captureStack(tmp, IndexOutOfBoundsException_init_$Create$_0);
    return tmp;
  }
  function IndexOutOfBoundsException() {
    captureStack(this, IndexOutOfBoundsException);
  }
  function ConcurrentModificationException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ConcurrentModificationException.call($this);
    return $this;
  }
  function ConcurrentModificationException_init_$Create$() {
    var tmp = ConcurrentModificationException_init_$Init$(objectCreate(protoOf(ConcurrentModificationException)));
    captureStack(tmp, ConcurrentModificationException_init_$Create$);
    return tmp;
  }
  function ConcurrentModificationException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    ConcurrentModificationException.call($this);
    return $this;
  }
  function ConcurrentModificationException_init_$Create$_0(message) {
    var tmp = ConcurrentModificationException_init_$Init$_0(message, objectCreate(protoOf(ConcurrentModificationException)));
    captureStack(tmp, ConcurrentModificationException_init_$Create$_0);
    return tmp;
  }
  function ConcurrentModificationException() {
    captureStack(this, ConcurrentModificationException);
  }
  function NullPointerException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NullPointerException.call($this);
    return $this;
  }
  function NullPointerException_init_$Create$() {
    var tmp = NullPointerException_init_$Init$(objectCreate(protoOf(NullPointerException)));
    captureStack(tmp, NullPointerException_init_$Create$);
    return tmp;
  }
  function NullPointerException() {
    captureStack(this, NullPointerException);
  }
  function NoWhenBranchMatchedException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NoWhenBranchMatchedException.call($this);
    return $this;
  }
  function NoWhenBranchMatchedException_init_$Create$() {
    var tmp = NoWhenBranchMatchedException_init_$Init$(objectCreate(protoOf(NoWhenBranchMatchedException)));
    captureStack(tmp, NoWhenBranchMatchedException_init_$Create$);
    return tmp;
  }
  function NoWhenBranchMatchedException() {
    captureStack(this, NoWhenBranchMatchedException);
  }
  function ClassCastException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ClassCastException.call($this);
    return $this;
  }
  function ClassCastException_init_$Create$() {
    var tmp = ClassCastException_init_$Init$(objectCreate(protoOf(ClassCastException)));
    captureStack(tmp, ClassCastException_init_$Create$);
    return tmp;
  }
  function ClassCastException() {
    captureStack(this, ClassCastException);
  }
  function fillFrom(src, dst) {
    var srcLen = src.length;
    var dstLen = dst.length;
    var index = 0;
    // Inline function 'kotlin.js.unsafeCast' call
    var arr = dst;
    while (index < srcLen && index < dstLen) {
      var tmp = index;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      arr[tmp] = src[_unary__edvuaz];
    }
    return dst;
  }
  function arrayCopyResize(source, newSize, defaultValue) {
    // Inline function 'kotlin.js.unsafeCast' call
    var result = source.slice(0, newSize);
    // Inline function 'kotlin.copyArrayType' call
    if (source.$type$ !== undefined) {
      result.$type$ = source.$type$;
    }
    var index = source.length;
    if (newSize > index) {
      // Inline function 'kotlin.js.asDynamic' call
      result.length = newSize;
      while (index < newSize) {
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        result[_unary__edvuaz] = defaultValue;
      }
    }
    return result;
  }
  function get_INV_2_26() {
    _init_properties_PlatformRandom_kt__6kjv62();
    return INV_2_26;
  }
  var INV_2_26;
  function get_INV_2_53() {
    _init_properties_PlatformRandom_kt__6kjv62();
    return INV_2_53;
  }
  var INV_2_53;
  function doubleFromParts(hi26, low27) {
    _init_properties_PlatformRandom_kt__6kjv62();
    return hi26 * get_INV_2_26() + low27 * get_INV_2_53();
  }
  function defaultPlatformRandom() {
    _init_properties_PlatformRandom_kt__6kjv62();
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp$ret$0 = Math.random() * Math.pow(2, 32) | 0;
    return Random_0(tmp$ret$0);
  }
  var properties_initialized_PlatformRandom_kt_uibhw8;
  function _init_properties_PlatformRandom_kt__6kjv62() {
    if (!properties_initialized_PlatformRandom_kt_uibhw8) {
      properties_initialized_PlatformRandom_kt_uibhw8 = true;
      // Inline function 'kotlin.math.pow' call
      INV_2_26 = Math.pow(2.0, -26);
      // Inline function 'kotlin.math.pow' call
      INV_2_53 = Math.pow(2.0, -53);
    }
  }
  function StringBuilder_init_$Init$(capacity, $this) {
    StringBuilder_init_$Init$_0($this);
    return $this;
  }
  function StringBuilder_init_$Create$(capacity) {
    return StringBuilder_init_$Init$(capacity, objectCreate(protoOf(StringBuilder)));
  }
  function StringBuilder_init_$Init$_0($this) {
    StringBuilder.call($this, '');
    return $this;
  }
  function StringBuilder_init_$Create$_0() {
    return StringBuilder_init_$Init$_0(objectCreate(protoOf(StringBuilder)));
  }
  function StringBuilder(content) {
    this.h4_1 = content;
  }
  protoOf(StringBuilder).a = function () {
    // Inline function 'kotlin.js.asDynamic' call
    return this.h4_1.length;
  };
  protoOf(StringBuilder).b = function (startIndex, endIndex) {
    // Inline function 'kotlin.text.substring' call
    // Inline function 'kotlin.js.asDynamic' call
    return this.h4_1.substring(startIndex, endIndex);
  };
  protoOf(StringBuilder).k4 = function (value) {
    this.h4_1 = this.h4_1 + toString(value);
    return this;
  };
  protoOf(StringBuilder).d = function (value) {
    this.h4_1 = this.h4_1 + toString_0(value);
    return this;
  };
  protoOf(StringBuilder).i4 = function (value) {
    this.h4_1 = this.h4_1 + toString_0(value);
    return this;
  };
  protoOf(StringBuilder).j4 = function (value) {
    var tmp = this;
    var tmp_0 = this.h4_1;
    tmp.h4_1 = tmp_0 + (value == null ? 'null' : value);
    return this;
  };
  protoOf(StringBuilder).toString = function () {
    return this.h4_1;
  };
  function checkRadix(radix) {
    if (!(2 <= radix ? radix <= 36 : false)) {
      throw IllegalArgumentException_init_$Create$_0('radix ' + radix + ' was not in valid range 2..36');
    }
    return radix;
  }
  function toString_2(_this__u8e3s4, radix) {
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.toString(checkRadix(radix));
  }
  function AbstractCollection$toString$lambda(this$0) {
    return function (it) {
      return it === this$0 ? '(this Collection)' : toString_0(it);
    };
  }
  function AbstractCollection() {
  }
  protoOf(AbstractCollection).j = function (element) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(this, Collection)) {
        tmp = this.i();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = this.e();
      while (_iterator__ex2g4s.f()) {
        var element_0 = _iterator__ex2g4s.g();
        if (equals(element_0, element)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractCollection).l = function (elements) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(elements, Collection)) {
        tmp = elements.i();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = elements.e();
      while (_iterator__ex2g4s.f()) {
        var element = _iterator__ex2g4s.g();
        if (!this.j(element)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractCollection).i = function () {
    return this.h() === 0;
  };
  protoOf(AbstractCollection).toString = function () {
    return joinToString_0(this, ', ', '[', ']', VOID, VOID, AbstractCollection$toString$lambda(this));
  };
  protoOf(AbstractCollection).toArray = function () {
    return collectionToArray(this);
  };
  function IteratorImpl_0($outer) {
    this.p4_1 = $outer;
    this.o4_1 = 0;
  }
  protoOf(IteratorImpl_0).f = function () {
    return this.o4_1 < this.p4_1.h();
  };
  protoOf(IteratorImpl_0).g = function () {
    if (!this.f())
      throw NoSuchElementException_init_$Create$();
    var _unary__edvuaz = this.o4_1;
    this.o4_1 = _unary__edvuaz + 1 | 0;
    return this.p4_1.k(_unary__edvuaz);
  };
  function Companion_3() {
    this.o1_1 = 2147483639;
  }
  protoOf(Companion_3).f2 = function (index, size) {
    if (index < 0 || index >= size) {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
    }
  };
  protoOf(Companion_3).g2 = function (index, size) {
    if (index < 0 || index > size) {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
    }
  };
  protoOf(Companion_3).l3 = function (oldCapacity, minCapacity) {
    var newCapacity = oldCapacity + (oldCapacity >> 1) | 0;
    if ((newCapacity - minCapacity | 0) < 0)
      newCapacity = minCapacity;
    if ((newCapacity - 2147483639 | 0) > 0)
      newCapacity = minCapacity > 2147483639 ? 2147483647 : 2147483639;
    return newCapacity;
  };
  protoOf(Companion_3).q1 = function (c) {
    var hashCode_0 = 1;
    var _iterator__ex2g4s = c.e();
    while (_iterator__ex2g4s.f()) {
      var e = _iterator__ex2g4s.g();
      var tmp = imul(31, hashCode_0);
      var tmp1_elvis_lhs = e == null ? null : hashCode(e);
      hashCode_0 = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    return hashCode_0;
  };
  protoOf(Companion_3).p1 = function (c, other) {
    if (!(c.h() === other.h()))
      return false;
    var otherIterator = other.e();
    var _iterator__ex2g4s = c.e();
    while (_iterator__ex2g4s.f()) {
      var elem = _iterator__ex2g4s.g();
      var elemOther = otherIterator.g();
      if (!equals(elem, elemOther)) {
        return false;
      }
    }
    return true;
  };
  var Companion_instance_3;
  function Companion_getInstance_3() {
    return Companion_instance_3;
  }
  function AbstractList() {
    AbstractCollection.call(this);
  }
  protoOf(AbstractList).e = function () {
    return new IteratorImpl_0(this);
  };
  protoOf(AbstractList).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtList) : false))
      return false;
    return Companion_instance_3.p1(this, other);
  };
  protoOf(AbstractList).hashCode = function () {
    return Companion_instance_3.q1(this);
  };
  function toString_3($this, entry) {
    return toString_4($this, entry.m()) + '=' + toString_4($this, entry.n());
  }
  function toString_4($this, o) {
    return o === $this ? '(this Map)' : toString_0(o);
  }
  function implFindEntry($this, key) {
    var tmp0 = $this.q();
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.e();
      while (_iterator__ex2g4s.f()) {
        var element = _iterator__ex2g4s.g();
        if (equals(element.m(), key)) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    return tmp$ret$1;
  }
  function Companion_4() {
  }
  var Companion_instance_4;
  function Companion_getInstance_4() {
    return Companion_instance_4;
  }
  function AbstractMap$toString$lambda(this$0) {
    return function (it) {
      return toString_3(this$0, it);
    };
  }
  function AbstractMap() {
    this.w1_1 = null;
    this.x1_1 = null;
  }
  protoOf(AbstractMap).o = function (key) {
    return !(implFindEntry(this, key) == null);
  };
  protoOf(AbstractMap).y1 = function (entry) {
    if (!(!(entry == null) ? isInterface(entry, Entry) : false))
      return false;
    var key = entry.m();
    var value = entry.n();
    // Inline function 'kotlin.collections.get' call
    var ourValue = (isInterface(this, KtMap) ? this : THROW_CCE()).p(key);
    if (!equals(value, ourValue)) {
      return false;
    }
    var tmp;
    if (ourValue == null) {
      // Inline function 'kotlin.collections.containsKey' call
      tmp = !(isInterface(this, KtMap) ? this : THROW_CCE()).o(key);
    } else {
      tmp = false;
    }
    if (tmp) {
      return false;
    }
    return true;
  };
  protoOf(AbstractMap).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtMap) : false))
      return false;
    if (!(this.h() === other.h()))
      return false;
    var tmp0 = other.q();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.i();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.e();
      while (_iterator__ex2g4s.f()) {
        var element = _iterator__ex2g4s.g();
        if (!this.y1(element)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractMap).p = function (key) {
    var tmp0_safe_receiver = implFindEntry(this, key);
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.n();
  };
  protoOf(AbstractMap).hashCode = function () {
    return hashCode(this.q());
  };
  protoOf(AbstractMap).i = function () {
    return this.h() === 0;
  };
  protoOf(AbstractMap).h = function () {
    return this.q().h();
  };
  protoOf(AbstractMap).toString = function () {
    var tmp = this.q();
    return joinToString_0(tmp, ', ', '{', '}', VOID, VOID, AbstractMap$toString$lambda(this));
  };
  function Companion_5() {
  }
  protoOf(Companion_5).a2 = function (c) {
    var hashCode_0 = 0;
    var _iterator__ex2g4s = c.e();
    while (_iterator__ex2g4s.f()) {
      var element = _iterator__ex2g4s.g();
      var tmp = hashCode_0;
      var tmp1_elvis_lhs = element == null ? null : hashCode(element);
      hashCode_0 = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    return hashCode_0;
  };
  protoOf(Companion_5).z1 = function (c, other) {
    if (!(c.h() === other.h()))
      return false;
    return c.l(other);
  };
  var Companion_instance_5;
  function Companion_getInstance_5() {
    return Companion_instance_5;
  }
  function collectionToArrayCommonImpl(collection) {
    if (collection.i()) {
      // Inline function 'kotlin.emptyArray' call
      return [];
    }
    // Inline function 'kotlin.arrayOfNulls' call
    var size = collection.h();
    var destination = Array(size);
    var iterator = collection.e();
    var index = 0;
    while (iterator.f()) {
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      destination[_unary__edvuaz] = iterator.g();
    }
    return destination;
  }
  function listOf(elements) {
    return elements.length > 0 ? asList(elements) : emptyList();
  }
  function emptyList() {
    return EmptyList_getInstance();
  }
  function EmptyList() {
    EmptyList_instance = this;
    this.q4_1 = new Long(-1478467534, -1720727600);
  }
  protoOf(EmptyList).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, KtList) : false) {
      tmp = other.i();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EmptyList).hashCode = function () {
    return 1;
  };
  protoOf(EmptyList).toString = function () {
    return '[]';
  };
  protoOf(EmptyList).h = function () {
    return 0;
  };
  protoOf(EmptyList).i = function () {
    return true;
  };
  protoOf(EmptyList).k = function (index) {
    throw IndexOutOfBoundsException_init_$Create$_0("Empty list doesn't contain element at index " + index + '.');
  };
  protoOf(EmptyList).e = function () {
    return EmptyIterator_instance;
  };
  var EmptyList_instance;
  function EmptyList_getInstance() {
    if (EmptyList_instance == null)
      new EmptyList();
    return EmptyList_instance;
  }
  function EmptyIterator() {
  }
  protoOf(EmptyIterator).f = function () {
    return false;
  };
  protoOf(EmptyIterator).g = function () {
    throw NoSuchElementException_init_$Create$();
  };
  var EmptyIterator_instance;
  function EmptyIterator_getInstance() {
    return EmptyIterator_instance;
  }
  function collectionSizeOrDefault(_this__u8e3s4, default_0) {
    var tmp;
    if (isInterface(_this__u8e3s4, Collection)) {
      tmp = _this__u8e3s4.h();
    } else {
      tmp = default_0;
    }
    return tmp;
  }
  function mapOf(pairs) {
    return pairs.length > 0 ? toMap(pairs, LinkedHashMap_init_$Create$_0(mapCapacity(pairs.length))) : emptyMap();
  }
  function toMap(_this__u8e3s4, destination) {
    // Inline function 'kotlin.apply' call
    putAll(destination, _this__u8e3s4);
    return destination;
  }
  function emptyMap() {
    var tmp = EmptyMap_getInstance();
    return isInterface(tmp, KtMap) ? tmp : THROW_CCE();
  }
  function putAll(_this__u8e3s4, pairs) {
    var inductionVariable = 0;
    var last = pairs.length;
    while (inductionVariable < last) {
      var _destruct__k2r9zo = pairs[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var key = _destruct__k2r9zo.t4();
      var value = _destruct__k2r9zo.u4();
      _this__u8e3s4.v1(key, value);
    }
  }
  function EmptyMap() {
    EmptyMap_instance = this;
    this.v4_1 = new Long(-888910638, 1920087921);
  }
  protoOf(EmptyMap).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, KtMap) : false) {
      tmp = other.i();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EmptyMap).hashCode = function () {
    return 0;
  };
  protoOf(EmptyMap).toString = function () {
    return '{}';
  };
  protoOf(EmptyMap).h = function () {
    return 0;
  };
  protoOf(EmptyMap).i = function () {
    return true;
  };
  protoOf(EmptyMap).w4 = function (key) {
    return false;
  };
  protoOf(EmptyMap).o = function (key) {
    if (!(key == null ? true : !(key == null)))
      return false;
    return this.w4((key == null ? true : !(key == null)) ? key : THROW_CCE());
  };
  protoOf(EmptyMap).x4 = function (key) {
    return null;
  };
  protoOf(EmptyMap).p = function (key) {
    if (!(key == null ? true : !(key == null)))
      return null;
    return this.x4((key == null ? true : !(key == null)) ? key : THROW_CCE());
  };
  protoOf(EmptyMap).q = function () {
    return EmptySet_getInstance();
  };
  var EmptyMap_instance;
  function EmptyMap_getInstance() {
    if (EmptyMap_instance == null)
      new EmptyMap();
    return EmptyMap_instance;
  }
  function setOf_0(elements) {
    return toSet(elements);
  }
  function EmptySet() {
    EmptySet_instance = this;
    this.y4_1 = new Long(1993859828, 793161749);
  }
  protoOf(EmptySet).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, KtSet) : false) {
      tmp = other.i();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EmptySet).hashCode = function () {
    return 0;
  };
  protoOf(EmptySet).toString = function () {
    return '[]';
  };
  protoOf(EmptySet).h = function () {
    return 0;
  };
  protoOf(EmptySet).i = function () {
    return true;
  };
  protoOf(EmptySet).z4 = function (element) {
    return false;
  };
  protoOf(EmptySet).j = function (element) {
    if (!false)
      return false;
    var tmp;
    if (false) {
      tmp = element;
    } else {
      tmp = THROW_CCE();
    }
    return this.z4(tmp);
  };
  protoOf(EmptySet).a5 = function (elements) {
    return elements.i();
  };
  protoOf(EmptySet).l = function (elements) {
    return this.a5(elements);
  };
  protoOf(EmptySet).e = function () {
    return EmptyIterator_instance;
  };
  var EmptySet_instance;
  function EmptySet_getInstance() {
    if (EmptySet_instance == null)
      new EmptySet();
    return EmptySet_instance;
  }
  function emptySet() {
    return EmptySet_getInstance();
  }
  function hashSetOf(elements) {
    return toCollection(elements, HashSet_init_$Create$_0(mapCapacity(elements.length)));
  }
  function enumEntries(entries) {
    return new EnumEntriesList(entries);
  }
  function EnumEntriesList(entries) {
    AbstractList.call(this);
    this.b5_1 = entries;
  }
  protoOf(EnumEntriesList).h = function () {
    return this.b5_1.length;
  };
  protoOf(EnumEntriesList).k = function (index) {
    Companion_instance_3.f2(index, this.b5_1.length);
    return this.b5_1[index];
  };
  protoOf(EnumEntriesList).c5 = function (element) {
    if (element === null)
      return false;
    var target = getOrNull(this.b5_1, element.s_1);
    return target === element;
  };
  protoOf(EnumEntriesList).j = function (element) {
    if (!(element instanceof Enum))
      return false;
    return this.c5(element instanceof Enum ? element : THROW_CCE());
  };
  function Default() {
    Default_instance = this;
    Random.call(this);
    this.d5_1 = defaultPlatformRandom();
  }
  protoOf(Default).e5 = function (bitCount) {
    return this.d5_1.e5(bitCount);
  };
  protoOf(Default).f5 = function () {
    return this.d5_1.f5();
  };
  protoOf(Default).g5 = function (until) {
    return this.d5_1.g5(until);
  };
  protoOf(Default).h5 = function (from, until) {
    return this.d5_1.h5(from, until);
  };
  protoOf(Default).i5 = function () {
    return this.d5_1.i5();
  };
  protoOf(Default).j5 = function () {
    return this.d5_1.j5();
  };
  var Default_instance;
  function Default_getInstance() {
    if (Default_instance == null)
      new Default();
    return Default_instance;
  }
  function Random() {
    Default_getInstance();
  }
  protoOf(Random).f5 = function () {
    return this.e5(32);
  };
  protoOf(Random).g5 = function (until) {
    return this.h5(0, until);
  };
  protoOf(Random).h5 = function (from, until) {
    checkRangeBounds(from, until);
    var n = until - from | 0;
    if (n > 0 || n === -2147483648) {
      var tmp;
      if ((n & (-n | 0)) === n) {
        var bitCount = fastLog2(n);
        tmp = this.e5(bitCount);
      } else {
        var v;
        do {
          var bits = this.f5() >>> 1 | 0;
          v = bits % n | 0;
        }
         while (((bits - v | 0) + (n - 1 | 0) | 0) < 0);
        tmp = v;
      }
      var rnd = tmp;
      return from + rnd | 0;
    } else {
      while (true) {
        var rnd_0 = this.f5();
        if (from <= rnd_0 ? rnd_0 < until : false)
          return rnd_0;
      }
    }
  };
  protoOf(Random).i5 = function () {
    return !(this.e5(1) === 0);
  };
  protoOf(Random).j5 = function () {
    return doubleFromParts(this.e5(26), this.e5(27));
  };
  function Random_0(seed) {
    return XorWowRandom_init_$Create$(seed, seed >> 31);
  }
  function checkRangeBounds(from, until) {
    // Inline function 'kotlin.require' call
    if (!(until > from)) {
      var message = boundsErrorMessage(from, until);
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return Unit_instance;
  }
  function fastLog2(value) {
    // Inline function 'kotlin.countLeadingZeroBits' call
    return 31 - clz32(value) | 0;
  }
  function boundsErrorMessage(from, until) {
    return 'Random range is empty: [' + toString_1(from) + ', ' + toString_1(until) + ').';
  }
  function takeUpperBits(_this__u8e3s4, bitCount) {
    return (_this__u8e3s4 >>> (32 - bitCount | 0) | 0) & (-bitCount | 0) >> 31;
  }
  function XorWowRandom_init_$Init$(seed1, seed2, $this) {
    XorWowRandom.call($this, seed1, seed2, 0, 0, ~seed1, seed1 << 10 ^ (seed2 >>> 4 | 0));
    return $this;
  }
  function XorWowRandom_init_$Create$(seed1, seed2) {
    return XorWowRandom_init_$Init$(seed1, seed2, objectCreate(protoOf(XorWowRandom)));
  }
  function Companion_6() {
    Companion_instance_6 = this;
    this.k5_1 = new Long(0, 0);
  }
  var Companion_instance_6;
  function Companion_getInstance_6() {
    if (Companion_instance_6 == null)
      new Companion_6();
    return Companion_instance_6;
  }
  function XorWowRandom(x, y, z, w, v, addend) {
    Companion_getInstance_6();
    Random.call(this);
    this.l5_1 = x;
    this.m5_1 = y;
    this.n5_1 = z;
    this.o5_1 = w;
    this.p5_1 = v;
    this.q5_1 = addend;
    // Inline function 'kotlin.require' call
    if (!!((this.l5_1 | this.m5_1 | this.n5_1 | this.o5_1 | this.p5_1) === 0)) {
      var message = 'Initial state must have at least one non-zero element.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 64)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.f5();
      }
       while (inductionVariable < 64);
  }
  protoOf(XorWowRandom).f5 = function () {
    var t = this.l5_1;
    t = t ^ (t >>> 2 | 0);
    this.l5_1 = this.m5_1;
    this.m5_1 = this.n5_1;
    this.n5_1 = this.o5_1;
    var v0 = this.p5_1;
    this.o5_1 = v0;
    t = t ^ t << 1 ^ v0 ^ v0 << 4;
    this.p5_1 = t;
    this.q5_1 = this.q5_1 + 362437 | 0;
    return t + this.q5_1 | 0;
  };
  protoOf(XorWowRandom).e5 = function (bitCount) {
    return takeUpperBits(this.f5(), bitCount);
  };
  function appendElement(_this__u8e3s4, element, transform) {
    if (!(transform == null))
      _this__u8e3s4.d(transform(element));
    else {
      if (element == null ? true : isCharSequence(element))
        _this__u8e3s4.d(element);
      else {
        if (element instanceof Char)
          _this__u8e3s4.k4(element.r5_1);
        else {
          _this__u8e3s4.d(toString_1(element));
        }
      }
    }
  }
  function padStart(_this__u8e3s4, length, padChar) {
    padChar = padChar === VOID ? _Char___init__impl__6a9atx(32) : padChar;
    return toString_1(padStart_0(isCharSequence(_this__u8e3s4) ? _this__u8e3s4 : THROW_CCE(), length, padChar));
  }
  function padStart_0(_this__u8e3s4, length, padChar) {
    padChar = padChar === VOID ? _Char___init__impl__6a9atx(32) : padChar;
    if (length < 0)
      throw IllegalArgumentException_init_$Create$_0('Desired length ' + length + ' is less than zero.');
    if (length <= charSequenceLength(_this__u8e3s4))
      return charSequenceSubSequence(_this__u8e3s4, 0, charSequenceLength(_this__u8e3s4));
    var sb = StringBuilder_init_$Create$(length);
    var inductionVariable = 1;
    var last = length - charSequenceLength(_this__u8e3s4) | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        sb.k4(padChar);
      }
       while (!(i === last));
    sb.d(_this__u8e3s4);
    return sb;
  }
  function Pair(first, second) {
    this.r4_1 = first;
    this.s4_1 = second;
  }
  protoOf(Pair).toString = function () {
    return '(' + toString_0(this.r4_1) + ', ' + toString_0(this.s4_1) + ')';
  };
  protoOf(Pair).t4 = function () {
    return this.r4_1;
  };
  protoOf(Pair).u4 = function () {
    return this.s4_1;
  };
  protoOf(Pair).hashCode = function () {
    var result = this.r4_1 == null ? 0 : hashCode(this.r4_1);
    result = imul(result, 31) + (this.s4_1 == null ? 0 : hashCode(this.s4_1)) | 0;
    return result;
  };
  protoOf(Pair).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Pair))
      return false;
    var tmp0_other_with_cast = other instanceof Pair ? other : THROW_CCE();
    if (!equals(this.r4_1, tmp0_other_with_cast.r4_1))
      return false;
    if (!equals(this.s4_1, tmp0_other_with_cast.s4_1))
      return false;
    return true;
  };
  function to(_this__u8e3s4, that) {
    return new Pair(_this__u8e3s4, that);
  }
  //region block: post-declaration
  protoOf(InternalHashMap).v2 = containsAllEntries;
  //endregion
  //region block: init
  Companion_instance = new Companion();
  Unit_instance = new Unit();
  Companion_instance_2 = new Companion_2();
  Companion_instance_3 = new Companion_3();
  Companion_instance_4 = new Companion_4();
  Companion_instance_5 = new Companion_5();
  EmptyIterator_instance = new EmptyIterator();
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = VOID;
  _.$_$.b = ArrayList_init_$Create$_0;
  _.$_$.c = IllegalArgumentException_init_$Create$_0;
  _.$_$.d = _Char___init__impl__6a9atx;
  _.$_$.e = Default_getInstance;
  _.$_$.f = Unit_instance;
  _.$_$.g = collectionSizeOrDefault;
  _.$_$.h = copyToArray;
  _.$_$.i = listOf;
  _.$_$.j = mapOf;
  _.$_$.k = setOf_0;
  _.$_$.l = enumEntries;
  _.$_$.m = getStringHashCode;
  _.$_$.n = initMetadataForClass;
  _.$_$.o = initMetadataForInterface;
  _.$_$.p = protoOf;
  _.$_$.q = toLong;
  _.$_$.r = toString_1;
  _.$_$.s = Random_0;
  _.$_$.t = coerceAtLeast;
  _.$_$.u = coerceIn;
  _.$_$.v = padStart;
  _.$_$.w = toString_2;
  _.$_$.x = Enum;
  _.$_$.y = Long;
  _.$_$.z = THROW_CCE;
  _.$_$.a1 = THROW_IAE;
  _.$_$.b1 = isFinite;
  _.$_$.c1 = noWhenBranchMatchedException;
  _.$_$.d1 = to;
  //endregion
  return _;
}(typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined' ? {} : globalThis['kotlin-kotlin-stdlib']);

;
var kotlin_org_jetbrains_kotlin_kotlin_dom_api_compat = function (_) {
  'use strict';
  //region block: pre-declaration
  //endregion
  return _;
}(typeof kotlin_org_jetbrains_kotlin_kotlin_dom_api_compat === 'undefined' ? {} : kotlin_org_jetbrains_kotlin_kotlin_dom_api_compat);

;
if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
  throw new Error("Error loading module 'Ddongmagochi:petweb'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'Ddongmagochi:petweb'.");
}
globalThis['Ddongmagochi:petweb'] = function (_, kotlin_kotlin) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var THROW_IAE = kotlin_kotlin.$_$.a1;
  var Unit_instance = kotlin_kotlin.$_$.f;
  var Enum = kotlin_kotlin.$_$.x;
  var protoOf = kotlin_kotlin.$_$.p;
  var initMetadataForClass = kotlin_kotlin.$_$.n;
  var VOID = kotlin_kotlin.$_$.a;
  var coerceIn = kotlin_kotlin.$_$.u;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.c1;
  var coerceAtLeast = kotlin_kotlin.$_$.t;
  var Random = kotlin_kotlin.$_$.s;
  var setOf = kotlin_kotlin.$_$.k;
  var toString = kotlin_kotlin.$_$.r;
  var IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.c;
  var isFinite = kotlin_kotlin.$_$.b1;
  var listOf = kotlin_kotlin.$_$.i;
  var enumEntries = kotlin_kotlin.$_$.l;
  var Long = kotlin_kotlin.$_$.y;
  var THROW_CCE = kotlin_kotlin.$_$.z;
  var initMetadataForInterface = kotlin_kotlin.$_$.o;
  var getStringHashCode = kotlin_kotlin.$_$.m;
  var to = kotlin_kotlin.$_$.d1;
  var mapOf = kotlin_kotlin.$_$.j;
  var Default_getInstance = kotlin_kotlin.$_$.e;
  var copyToArray = kotlin_kotlin.$_$.h;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.g;
  var ArrayList_init_$Create$ = kotlin_kotlin.$_$.b;
  var toLong = kotlin_kotlin.$_$.q;
  var toString_0 = kotlin_kotlin.$_$.w;
  var _Char___init__impl__6a9atx = kotlin_kotlin.$_$.d;
  var padStart = kotlin_kotlin.$_$.v;
  //endregion
  //region block: pre-declaration
  initMetadataForClass(Move, 'Move', VOID, Enum);
  initMetadataForClass(Spring, 'Spring');
  initMetadataForClass(Pose, 'Pose', Pose);
  initMetadataForClass(Companion, 'Companion', Companion);
  initMetadataForClass(Condition, 'Condition', VOID, Enum);
  initMetadataForClass(Ending, 'Ending', VOID, Enum);
  initMetadataForClass(Growth, 'Growth');
  initMetadataForClass(CareEffect, 'CareEffect', VOID, Enum);
  function fill$default(rgb, opacity, $super) {
    opacity = opacity === VOID ? 1.0 : opacity;
    var tmp;
    if ($super === VOID) {
      this.l9(rgb, opacity);
      tmp = Unit_instance;
    } else {
      tmp = $super.l9.call(this, rgb, opacity);
    }
    return tmp;
  }
  function line$default(rgb, weight, opacity, $super) {
    opacity = opacity === VOID ? 1.0 : opacity;
    var tmp;
    if ($super === VOID) {
      this.i9(rgb, weight, opacity);
      tmp = Unit_instance;
    } else {
      tmp = $super.i9.call(this, rgb, weight, opacity);
    }
    return tmp;
  }
  function radial$default(x, y, radius, inner, outer, opacity, $super) {
    opacity = opacity === VOID ? 1.0 : opacity;
    var tmp;
    if ($super === VOID) {
      this.q9(x, y, radius, inner, outer, opacity);
      tmp = Unit_instance;
    } else {
      tmp = $super.q9.call(this, x, y, radius, inner, outer, opacity);
    }
    return tmp;
  }
  initMetadataForInterface(Paper, 'Paper');
  initMetadataForClass(Story, 'Story');
  initMetadataForClass(Punchline, 'Punchline');
  initMetadataForClass(Place, 'Place', VOID, Enum);
  initMetadataForClass(Request, 'Request', VOID, Enum);
  initMetadataForClass(Effect, 'Effect', VOID, Enum);
  initMetadataForClass(Contact, 'Contact', VOID, Enum);
  initMetadataForClass(Finger, 'Finger', VOID, Enum);
  initMetadataForClass(WebPaper, 'WebPaper', VOID, VOID, [Paper]);
  //endregion
  var Move_IDLE_instance;
  var Move_ARRIVE_instance;
  var Move_LOOK_instance;
  var Move_STRETCH_instance;
  var Move_WAVE_instance;
  var Move_YAWN_instance;
  var Move_NAP_instance;
  var Move_WAKE_instance;
  var Move_PAT_instance;
  var Move_PET_instance;
  var Move_CHEEK_instance;
  var Move_TICKLE_instance;
  var Move_GLASSES_instance;
  var Move_HIGH_FIVE_instance;
  var Move_JUMP_instance;
  var Move_KICK_instance;
  var Move_SIP_instance;
  var Move_WALK_instance;
  var Move_REST_instance;
  var Move_RISE_instance;
  var Move_EAT_instance;
  var Move_GIFT_instance;
  var Move_QUIET_instance;
  function valueOf(value) {
    switch (value) {
      case 'IDLE':
        return Move_IDLE_getInstance();
      case 'ARRIVE':
        return Move_ARRIVE_getInstance();
      case 'LOOK':
        return Move_LOOK_getInstance();
      case 'STRETCH':
        return Move_STRETCH_getInstance();
      case 'WAVE':
        return Move_WAVE_getInstance();
      case 'YAWN':
        return Move_YAWN_getInstance();
      case 'NAP':
        return Move_NAP_getInstance();
      case 'WAKE':
        return Move_WAKE_getInstance();
      case 'PAT':
        return Move_PAT_getInstance();
      case 'PET':
        return Move_PET_getInstance();
      case 'CHEEK':
        return Move_CHEEK_getInstance();
      case 'TICKLE':
        return Move_TICKLE_getInstance();
      case 'GLASSES':
        return Move_GLASSES_getInstance();
      case 'HIGH_FIVE':
        return Move_HIGH_FIVE_getInstance();
      case 'JUMP':
        return Move_JUMP_getInstance();
      case 'KICK':
        return Move_KICK_getInstance();
      case 'SIP':
        return Move_SIP_getInstance();
      case 'WALK':
        return Move_WALK_getInstance();
      case 'REST':
        return Move_REST_getInstance();
      case 'RISE':
        return Move_RISE_getInstance();
      case 'EAT':
        return Move_EAT_getInstance();
      case 'GIFT':
        return Move_GIFT_getInstance();
      case 'QUIET':
        return Move_QUIET_getInstance();
      default:
        Move_initEntries();
        THROW_IAE('No enum constant value.');
        break;
    }
  }
  var Move_entriesInitialized;
  function Move_initEntries() {
    if (Move_entriesInitialized)
      return Unit_instance;
    Move_entriesInitialized = true;
    Move_IDLE_instance = new Move('IDLE', 0);
    Move_ARRIVE_instance = new Move('ARRIVE', 1);
    Move_LOOK_instance = new Move('LOOK', 2);
    Move_STRETCH_instance = new Move('STRETCH', 3);
    Move_WAVE_instance = new Move('WAVE', 4);
    Move_YAWN_instance = new Move('YAWN', 5);
    Move_NAP_instance = new Move('NAP', 6);
    Move_WAKE_instance = new Move('WAKE', 7);
    Move_PAT_instance = new Move('PAT', 8);
    Move_PET_instance = new Move('PET', 9);
    Move_CHEEK_instance = new Move('CHEEK', 10);
    Move_TICKLE_instance = new Move('TICKLE', 11);
    Move_GLASSES_instance = new Move('GLASSES', 12);
    Move_HIGH_FIVE_instance = new Move('HIGH_FIVE', 13);
    Move_JUMP_instance = new Move('JUMP', 14);
    Move_KICK_instance = new Move('KICK', 15);
    Move_SIP_instance = new Move('SIP', 16);
    Move_WALK_instance = new Move('WALK', 17);
    Move_REST_instance = new Move('REST', 18);
    Move_RISE_instance = new Move('RISE', 19);
    Move_EAT_instance = new Move('EAT', 20);
    Move_GIFT_instance = new Move('GIFT', 21);
    Move_QUIET_instance = new Move('QUIET', 22);
  }
  function Move(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function Spring(stiffness, damping) {
    this.s5_1 = stiffness;
    this.t5_1 = damping;
    this.u5_1 = 0.0;
    this.v5_1 = 0.0;
  }
  protoOf(Spring).w5 = function (target, dt) {
    this.v5_1 = this.v5_1 + ((target - this.u5_1) * this.s5_1 - this.v5_1 * this.t5_1) * dt;
    this.u5_1 = this.u5_1 + this.v5_1 * dt;
    return this.u5_1;
  };
  protoOf(Spring).x5 = function () {
    this.u5_1 = 0.0;
    this.v5_1 = 0.0;
  };
  function Pose() {
    this.y5_1 = 714.0;
    this.z5_1 = 850.0;
    this.a6_1 = 0;
    this.b6_1 = 0.87;
    this.c6_1 = 0.0;
    this.d6_1 = false;
    this.e6_1 = 0.0;
    this.f6_1 = 600.0;
    this.g6_1 = 0.0;
    this.h6_1 = 0.0;
    this.i6_1 = 1.0;
    this.j6_1 = 1.0;
    this.k6_1 = 0.0;
    this.l6_1 = 0.0;
    this.m6_1 = 0.0;
    this.n6_1 = 0.0;
    this.o6_1 = 0.0;
    this.p6_1 = 0.0;
    this.q6_1 = 0.0;
    this.r6_1 = 0.0;
    this.s6_1 = 0.0;
    this.t6_1 = 1.0;
    this.u6_1 = 0.0;
    this.v6_1 = 0.0;
    this.w6_1 = 0.0;
    this.x6_1 = 0.0;
    this.y6_1 = 0.0;
    this.z6_1 = 0.0;
    this.a7_1 = Move_IDLE_getInstance();
    this.b7_1 = 0.0;
    this.c7_1 = 0.0;
    this.d7_1 = 0.0;
    this.e7_1 = 0.0;
    this.f7_1 = 0.0;
    this.g7_1 = false;
  }
  function unit(v) {
    return coerceIn(v, 0.0, 1.0);
  }
  function smooth(t) {
    var x = unit(t);
    return x * x * (3.0 - 2.0 * x);
  }
  function fade(t, length) {
    return smooth(t / 0.105) * smooth((length - t) / 0.32);
  }
  function play($this, next) {
    $this.i7_1 = next;
    $this.x7_1 = 0.0;
    var tmp = $this;
    switch (next.s_1) {
      case 0:
      case 22:
        tmp.y7_1 = 1.0E9;
        break;
      case 1:
      case 4:
        tmp.y7_1 = 1.94;
        break;
      case 6:
        tmp.y7_1 = 7.8;
        break;
      case 2:
        tmp.y7_1 = 2.24;
        break;
      case 5:
      case 3:
        tmp.y7_1 = 2.2;
        break;
      case 8:
      case 10:
      case 15:
        tmp.y7_1 = 1.21;
        break;
      case 9:
      case 18:
        tmp.y7_1 = 2.46;
        break;
      case 16:
      case 17:
      case 20:
      case 19:
        tmp.y7_1 = 3.06;
        break;
      case 21:
        tmp.y7_1 = 2.36;
        break;
      default:
        tmp.y7_1 = 1.64;
        break;
    }
    if (next.equals(Move_IDLE_getInstance()))
      $this.b8_1 = $this.w7_1 + 2.4 + $this.m7_1.j5() * 2.8;
  }
  function part($this, x, y) {
    var dx = x - $this.h7_1.y5_1;
    var dy = y - $this.h7_1.f6_1;
    // Inline function 'kotlin.math.cos' call
    var x_0 = $this.h7_1.h6_1;
    var tmp = dx * Math.cos(x_0);
    // Inline function 'kotlin.math.sin' call
    var x_1 = $this.h7_1.h6_1;
    var u = (tmp + dy * Math.sin(x_1)) / $this.h7_1.i6_1;
    // Inline function 'kotlin.math.cos' call
    var x_2 = $this.h7_1.h6_1;
    var tmp_0 = dy * Math.cos(x_2);
    // Inline function 'kotlin.math.sin' call
    var x_3 = $this.h7_1.h6_1;
    var v = (tmp_0 - dx * Math.sin(x_3)) / $this.h7_1.j6_1;
    var hx = (u - 12 * $this.h7_1.l6_1) * $this.h7_1.i6_1 / $this.h7_1.b6_1;
    var hy = (v + 88 - 6 * $this.h7_1.m6_1 - 12 * $this.h7_1.x6_1) * $this.h7_1.j6_1 / $this.h7_1.b6_1;
    var hr = $this.h7_1.a6_1 === 5 ? 562.0 : 420.0;
    var tmp_1;
    var tmp_2;
    // Inline function 'kotlin.math.abs' call
    if (Math.abs(hx) < 185) {
      var containsLower = -hr;
      tmp_2 = hy <= -208.0 ? containsLower <= hy : false;
    } else {
      tmp_2 = false;
    }
    if (tmp_2) {
      tmp_1 = Move_PAT_getInstance();
    } else {
      var tmp_3;
      // Inline function 'kotlin.math.abs' call
      if (Math.abs(hx) < 121) {
        var containsLower_0 = -199.0;
        tmp_3 = hy <= -136.0 ? containsLower_0 <= hy : false;
      } else {
        tmp_3 = false;
      }
      if (tmp_3) {
        tmp_1 = Move_GLASSES_getInstance();
      } else {
        var tmp_4;
        // Inline function 'kotlin.math.abs' call
        if (Math.abs(hx) < 177) {
          tmp_4 = -208.0 <= hy ? hy <= 11.0 : false;
        } else {
          tmp_4 = false;
        }
        if (tmp_4) {
          tmp_1 = Move_CHEEK_getInstance();
        } else {
          var tmp_5;
          // Inline function 'kotlin.math.abs' call
          var containsArg = Math.abs(u);
          if (90.0 <= containsArg ? containsArg <= 292.0 : false) {
            tmp_5 = -258.0 <= v ? v <= 169.0 : false;
          } else {
            tmp_5 = false;
          }
          if (tmp_5) {
            tmp_1 = Move_HIGH_FIVE_getInstance();
          } else {
            var tmp_6;
            // Inline function 'kotlin.math.abs' call
            if (Math.abs(u) <= 125) {
              tmp_6 = 168.0 <= v ? v <= 295.0 : false;
            } else {
              tmp_6 = false;
            }
            if (tmp_6) {
              tmp_1 = Move_KICK_getInstance();
            } else {
              var tmp_7;
              // Inline function 'kotlin.math.abs' call
              if (Math.abs(u) <= 100) {
                tmp_7 = -92.0 <= v ? v <= 168.0 : false;
              } else {
                tmp_7 = false;
              }
              if (tmp_7) {
                tmp_1 = Move_JUMP_getInstance();
              } else {
                tmp_1 = Move_LOOK_getInstance();
              }
            }
          }
        }
      }
    }
    return tmp_1;
  }
  function evaluate($this, dt) {
    var tmp = $this;
    var tmp_0;
    if ($this.k7_1 || $this.l7_1) {
      tmp_0 = $this.q7_1;
    } else {
      var tmp_1 = $this.p7_1;
      var tmp_2 = $this.q7_1 - $this.p7_1;
      // Inline function 'kotlin.math.exp' call
      var x = -dt * 4.4;
      tmp_0 = tmp_1 + tmp_2 * (1.0 - Math.exp(x));
    }
    tmp.p7_1 = tmp_0;
    $this.n7_1 = $this.n7_1 + dt;
    var t = $this.x7_1;
    var f = $this.x7_1 >= $this.y7_1 ? 0.0 : fade(t + 0.037, $this.y7_1);
    var g = $this.l7_1 ? 1.0 : f;
    // Inline function 'kotlin.math.sin' call
    var x_0 = $this.w7_1 * 2.08;
    var tmp_3 = Math.sin(x_0);
    // Inline function 'kotlin.math.sin' call
    var x_1 = $this.w7_1 * 4.16 + 0.75;
    var breathing = tmp_3 + 0.2 * Math.sin(x_1);
    var nap = $this.i7_1.equals(Move_NAP_getInstance()) || $this.i7_1.equals(Move_REST_getInstance());
    var aimed = $this.i7_1.equals(Move_LOOK_getInstance()) || !$this.j7_1.equals(Contact_FREE_getInstance()) || ($this.i7_1.equals(Move_IDLE_getInstance()) && $this.w7_1 < $this.l8_1);
    var tmp_4;
    if ($this.i7_1.equals(Move_GLASSES_getInstance())) {
      tmp_4 = 0.41;
    } else if (aimed) {
      tmp_4 = coerceIn(($this.f8_1 - 714.0) / 220.0, -1.0, 1.0);
    } else {
      // Inline function 'kotlin.math.sin' call
      var x_2 = $this.w7_1 * 1.33;
      tmp_4 = 0.22 * Math.sin(x_2);
    }
    var targetX = tmp_4;
    var tmp_5;
    if ($this.i7_1.equals(Move_GLASSES_getInstance())) {
      tmp_5 = -1.0;
    } else if (aimed) {
      tmp_5 = coerceIn(($this.g8_1 - 540.0) / 186.0, -1.0, 1.0);
    } else {
      // Inline function 'kotlin.math.cos' call
      var x_3 = $this.w7_1 * 1.01;
      tmp_5 = 0.15 * Math.cos(x_3);
    }
    var targetY = tmp_5;
    var aimX = coerceIn($this.u7_1.w5(targetX, dt), -1.05, 1.05);
    var aimY = coerceIn($this.v7_1.w5(targetY, dt), -1.05, 1.05);
    // Inline function 'kotlin.math.abs' call
    var x_4 = $this.w7_1 - $this.a8_1 - 0.095;
    var tmp$ret$5 = Math.abs(x_4);
    var blink = unit(1.0 - tmp$ret$5 / 0.099);
    var bend = 0.0;
    var compression = 0.0;
    var offFloor = 0.0;
    var left = 0.12;
    var right = 0.26;
    var kick = 0.0;
    var shut = $this.k7_1 || $this.l7_1 ? 0.0 : smooth(blink);
    var wink = 0.0;
    var grin = 0.0;
    var blush = 0.0;
    var mouth = 0.0;
    var puff = 0.0;
    var glow = 0.0;
    var sip = 0.0;
    var bite = 0.0;
    var stride = 0.0;
    // Inline function 'kotlin.math.sin' call
    var x_5 = t * 10.1;
    var bob = Math.sin(x_5);
    switch ($this.i7_1.s_1) {
      case 0:
        var tmp_6 = right;
        // Inline function 'kotlin.math.sin' call

        var x_6 = $this.w7_1 * 1.66;
        right = tmp_6 + 0.08 * Math.sin(x_6);
        break;
      case 22:
        shut = 1.0;
        left = 0.0;
        right = 0.0;
        break;
      case 2:
        bend = $this.e8_1 * f * 0.088;
        mouth = 0.49 * g;
        if (targetX > 0)
          right = right + 0.5 * f;
        else
          left = left + 0.5 * f;
        break;
      case 1:
      case 4:
      case 13:
        // Inline function 'kotlin.math.sin' call

        var x_7 = t * 15.7;
        var arm = f * (1.26 + 0.29 * Math.sin(x_7));
        if ($this.e8_1 > 0)
          right = right + arm;
        else
          left = left + arm;
        bend = -$this.e8_1 * 0.104 * f;
        grin = g;
        blush = 0.75 * g;
        if ($this.i7_1.equals(Move_ARRIVE_getInstance()))
          offFloor = evaluate$arc(t, 0.14, 0.54, 53.0);
        if ($this.i7_1.equals(Move_HIGH_FIVE_getInstance())) {
          wink = g;
          glow = f;
        }

        break;
      case 10:
        bend = -$this.e8_1 * 0.138 * f;
        compression = 0.079 * f;
        wink = g;
        puff = g;
        mouth = 0.67 * g;
        blush = g;
        left = left + 0.53 * f;
        right = right + 0.48 * f;
        break;
      case 11:
        // Inline function 'kotlin.math.sin' call

        var x_8 = t * 20.0;
        bend = 0.14 * Math.sin(x_8) * f;
        grin = g;
        shut = g;
        blush = g;
        left = left + (0.85 * f + bob * 0.4 * f);
        right = right + (0.85 * f - bob * 0.4 * f);
        // Inline function 'kotlin.math.sin' call

        var x_9 = t * 20.0;
        kick = Math.sin(x_9) * f;
        offFloor = evaluate$arc(t, 0.08, 0.45, 54.0) + evaluate$arc(t, 0.54, 0.44, 38.0);
        break;
      case 8:
      case 9:
        bend = ($this.i7_1.equals(Move_PET_getInstance()) ? 0.19 * targetX : 0.1 * $this.e8_1) * f;
        var tmp_7;
        if ($this.i7_1.equals(Move_PET_getInstance())) {
          // Inline function 'kotlin.math.sin' call
          var x_10 = t * 7.8;
          tmp_7 = 0.075 + 0.025 * Math.sin(x_10);
        } else {
          tmp_7 = 0.115;
        }

        compression = tmp_7 * f;
        grin = $this.i7_1.equals(Move_PET_getInstance()) ? 0.75 * g : 0.31 * g;
        shut = g;
        blush = g;
        left = left + 0.18 * f;
        right = right + 0.2 * f;
        break;
      case 12:
        mouth = g;
        bend = -0.075 * f;
        left = left + 0.57 * f;
        right = right + 0.31 * f;
        // Inline function 'kotlin.math.sin' call

        var x_11 = t * 9.8;
        kick = Math.sin(x_11) * f;
        break;
      case 14:
      case 21:
        var high = $this.i7_1.equals(Move_JUMP_getInstance());
        offFloor = evaluate$arc(t, 0.15, 0.66, high ? 143.0 : 101.0) + evaluate$arc(t, 0.85, 0.37, 32.0);
        var tuck = unit(($this.p7_1 - 0.88) / 0.16);
        compression = evaluate$arc(t, 0.0, 0.2, 0.12) + evaluate$arc(t, 0.78, 0.19, 0.105) + offFloor * (tuck * 1.8 - 1) / 1520;
        var tmp_8 = f * 0.064;
        // Inline function 'kotlin.math.sin' call

        var x_12 = t * 6.4;
        bend = tmp_8 * Math.sin(x_12);
        grin = g;
        blush = g;
        glow = g;
        left = left + 1.35 * f;
        right = right + 1.22 * f;
        kick = f * 0.71;
        if (high) {
          var tmp14 = shut;
          // Inline function 'kotlin.math.max' call
          var b = evaluate$arc(t, 0.14, 0.75, 1.3);
          shut = Math.max(tmp14, b);
        }

        break;
      case 15:
      case 17:
        // Inline function 'kotlin.math.sin' call

        var x_13 = t * 12.3;
        kick = f * Math.sin(x_13);
        var tmp_9;
        if ($this.i7_1.equals(Move_WALK_getInstance())) {
          // Inline function 'kotlin.math.abs' call
          var x_14 = kick;
          tmp_9 = 31.0 * Math.abs(x_14);
        } else {
          tmp_9 = 0.0;
        }

        offFloor = tmp_9;
        if ($this.i7_1.equals(Move_WALK_getInstance())) {
          // Inline function 'kotlin.math.sin' call
          var x_15 = 2 * 3.141592653589793 * t / $this.y7_1;
          stride = 148 * Math.sin(x_15) * f;
        }

        bend = -0.09 * kick;
        grin = g;
        left = left + (0.5 * f + 0.4 * kick);
        right = right + (0.48 * f - 0.4 * kick);
        break;
      case 16:
        sip = $this.l7_1 ? 1.0 : f * smooth((t + 0.12) / 0.52);
        mouth = g * 0.62;
        blush = 0.52 * g;
        var tmp19 = shut;
        // Inline function 'kotlin.math.max' call

        var b_0 = g * smooth((t - 0.34) / 0.24);
        shut = Math.max(tmp19, b_0);
        bend = -0.055 * f;
        // Inline function 'kotlin.math.sin' call

        var x_16 = t * 10.0;
        compression = 0.026 * Math.sin(x_16) * f;
        break;
      case 20:
        bite = $this.l7_1 ? 1.0 : f * smooth((t + 0.1) / 0.51);
        // Inline function 'kotlin.math.cos' call

        var x_17 = t * 8.8;
        mouth = g * (0.52 + 0.32 * Math.cos(x_17));
        var tmp23 = shut;
        // Inline function 'kotlin.math.max' call

        var b_1 = g * smooth((t - 0.46) / 0.24);
        shut = Math.max(tmp23, b_1);
        // Inline function 'kotlin.math.sin' call

        var x_18 = t * 8.8;
        compression = 0.039 * Math.sin(x_18) * f;
        // Inline function 'kotlin.math.cos' call

        var x_19 = t * 4.4;
        bend = 0.055 * Math.cos(x_19) * f;
        blush = 0.92 * g;
        if ($this.l7_1) {
          mouth = 0.8;
          shut = 1.0;
        }

        break;
      case 19:
        // Inline function 'kotlin.math.sin' call

        var x_20 = t * 3.4;
        var reach = Math.sin(x_20);
        left = left + f * (1.33 + 0.3 * reach);
        right = right + f * (1.4 - 0.3 * reach);
        compression = -0.108 * f;
        bend = 0.158 * reach * f;
        grin = g * 0.89;
        // Inline function 'kotlin.math.max' call

        var a = shut;
        shut = Math.max(a, g);
        blush = 0.5 * g;
        offFloor = evaluate$arc(t, 0.09, 0.48, 45.0);
        break;
      case 3:
      case 5:
      case 7:
        var waking = $this.i7_1.equals(Move_WAKE_getInstance());
        left = left + 1.54 * f;
        right = right + 1.44 * f;
        compression = -0.08 * f;
        shut = waking ? 0.0 : g;
        grin = waking || $this.i7_1.equals(Move_STRETCH_getInstance()) ? g : 0.0;
        mouth = $this.i7_1.equals(Move_YAWN_getInstance()) ? g : 0.0;
        // Inline function 'kotlin.math.sin' call

        var x_21 = t * 3.4;
        bend = 0.08 * Math.sin(x_21) * f;
        if (waking)
          offFloor = evaluate$arc(t, 0.1, 0.41, 38.0);
        break;
      case 6:
      case 18:
        shut = $this.i7_1.equals(Move_NAP_getInstance()) ? 1.0 : g;
        compression = 0.107 * f;
        bend = 0.115 * f;
        right = 0.05;
        left = 0.05;
        blush = 0.64 * g;
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    var tilt = coerceIn($this.r7_1.w5(bend, dt), -0.22, 0.22);
    var squash = coerceIn($this.s7_1.w5(compression, dt), -0.118, 0.161);
    var tmp_10;
    if (!$this.i7_1.equals(Move_GLASSES_getInstance())) {
      tmp_10 = 0.0;
    } else if (!$this.j7_1.equals(Contact_FREE_getInstance()) && $this.x7_1 > 0.18) {
      tmp_10 = coerceIn(($this.g8_1 - $this.h8_1) * 0.0045 - ($this.f8_1 - $this.i8_1) * 0.0017, -0.54, 0.53);
    } else {
      // Inline function 'kotlin.math.sin' call
      var x_22 = t * 12.0;
      tmp_10 = 0.23 * Math.sin(x_22) * f;
    }
    var recoilTarget = tmp_10;
    var tmp_11 = -tilt * 1.2;
    // Inline function 'kotlin.math.sin' call
    var x_23 = $this.w7_1 * 2.6;
    var tmp$ret$28 = Math.sin(x_23);
    var recoil = coerceIn($this.t7_1.w5(tmp_11 + tmp$ret$28 * 0.037 + offFloor * 6.0E-4 + recoilTarget, dt), -0.6, 0.69);
    var shift = $this.k7_1 || $this.l7_1 ? 0.0 : 1.0;
    var breath = (nap ? 0.032 : 0.016) * breathing * shift;
    $this.h7_1.g7_1 = $this.l7_1;
    // Inline function 'kotlin.with' call
    var $this$with = $this.h7_1;
    $this$with.b6_1 = $this.p7_1;
    $this$with.c6_1 = $this.n7_1 < 2.65 && shift > 0.0 ? $this.n7_1 / 2.65 : 0.0;
    $this$with.d6_1 = ($this.o7_1 && $this$with.c6_1 > 0.0);
    var tmp_12 = $this$with;
    var tmp_13 = tilt * 178;
    // Inline function 'kotlin.math.sin' call
    var x_24 = $this.w7_1 * 1.15;
    tmp_12.y5_1 = 714.0 + shift * (tmp_13 + Math.sin(x_24) * 3.7 + stride);
    $this$with.i6_1 = (1.0 + squash * 0.6 * shift - breath * 0.46) * $this$with.b6_1;
    $this$with.j6_1 = (1.0 - squash * shift * 0.64 + breath) * $this$with.b6_1;
    var path = (1.0 - unit(($this$with.b6_1 - 0.87) / 0.17) * 0.61) * offFloor;
    var clearance = coerceAtLeast($this$with.z5_1 - 338 * $this$with.j6_1 - 420 * $this$with.b6_1 - 14, 0.0);
    var tmp_14 = $this$with;
    // Inline function 'kotlin.math.min' call
    tmp_14.g6_1 = Math.min(path, clearance) * shift;
    $this$with.f6_1 = $this$with.z5_1 - 250 * $this$with.j6_1 - $this$with.g6_1;
    $this$with.h6_1 = tilt * shift;
    $this$with.k6_1 = recoil * shift;
    $this$with.l6_1 = $this$with.g7_1 ? $this.i7_1.equals(Move_GLASSES_getInstance()) ? 0.3 : 0.0 : aimX;
    $this$with.m6_1 = $this$with.g7_1 ? $this.i7_1.equals(Move_GLASSES_getInstance()) ? -1.0 : 0.0 : aimY;
    $this$with.n6_1 = unit(shut);
    $this$with.o6_1 = unit(wink);
    $this$with.p6_1 = unit(mouth);
    $this$with.q6_1 = unit(grin);
    $this$with.r6_1 = unit(blush);
    $this$with.s6_1 = unit(puff);
    $this$with.t6_1 = $this.e8_1;
    $this$with.u6_1 = $this$with.g7_1 ? 0.14 : left + 0.043 * breathing * shift;
    $this$with.v6_1 = $this$with.g7_1 ? 0.52 : right - 0.037 * breathing * shift;
    $this$with.w6_1 = kick * shift;
    $this$with.x6_1 = nap ? g : 0.0;
    $this$with.y6_1 = sip;
    $this$with.e6_1 = bite;
    $this$with.z6_1 = glow;
    $this$with.a7_1 = $this.i7_1;
    $this$with.b7_1 = $this.x7_1;
    $this$with.c7_1 = $this$with.g7_1 ? 0.5 : unit($this.x7_1 / $this.y7_1);
    $this$with.d7_1 = $this.w7_1 * shift;
    $this$with.e7_1 = $this.f8_1;
    $this$with.f7_1 = $this.g8_1;
  }
  function evaluate$arc(t, start, duration, height) {
    var u = unit((t - start) / duration);
    return 4.0 * u * (1.0 - u) * height;
  }
  function Companion(seed) {
    seed = seed === VOID ? 17 : seed;
    var tmp = this;
    // Inline function 'kotlin.apply' call
    var this_0 = new Pose();
    this_0.i6_1 = 0.87;
    this_0.j6_1 = 0.87;
    this_0.f6_1 = 632.5;
    tmp.h7_1 = this_0;
    this.i7_1 = Move_IDLE_getInstance();
    this.j7_1 = Contact_FREE_getInstance();
    this.k7_1 = false;
    this.l7_1 = false;
    this.m7_1 = Random(seed);
    this.n7_1 = 9.0;
    this.o7_1 = false;
    this.p7_1 = 0.87;
    this.q7_1 = 0.87;
    this.r7_1 = new Spring(146.0, 19.0);
    this.s7_1 = new Spring(220.0, 19.0);
    this.t7_1 = new Spring(128.0, 6.9);
    this.u7_1 = new Spring(270.0, 25.0);
    this.v7_1 = new Spring(270.0, 25.0);
    this.w7_1 = 0.0;
    this.x7_1 = 0.0;
    this.y7_1 = 0.0;
    this.z7_1 = 1.13;
    this.a8_1 = -5.0;
    this.b8_1 = 2.7;
    this.c8_1 = 37.0 + this.m7_1.j5() * 12;
    this.d8_1 = this.m7_1.h5(0, 3);
    this.e8_1 = 1.0;
    this.f8_1 = 714.0;
    this.g8_1 = 600.0;
    this.h8_1 = 600.0;
    this.i8_1 = 714.0;
    this.j8_1 = 0.0;
    this.k8_1 = 0.0;
    this.l8_1 = -1.0;
    this.m8_1 = -9.0;
    this.n8_1 = 0;
    this.o8_1 = setOf([Move_CHEEK_getInstance(), Move_PET_getInstance(), Move_GLASSES_getInstance(), Move_HIGH_FIVE_getInstance(), Move_LOOK_getInstance()]);
  }
  protoOf(Companion).p8 = function (stage) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(0 <= stage ? stage <= 5 : false)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    var tmp = this;
    switch (stage) {
      case 0:
        tmp.q7_1 = 0.87;
        break;
      case 1:
        tmp.q7_1 = 0.91;
        break;
      case 2:
        tmp.q7_1 = 0.95;
        break;
      case 3:
        tmp.q7_1 = 0.98;
        break;
      case 4:
        tmp.q7_1 = 1.01;
        break;
      default:
        tmp.q7_1 = 1.04;
        break;
    }
    if (!(stage === this.h7_1.a6_1) || this.w7_1 === 0.0) {
      if (this.w7_1 === 0.0 || stage < this.h7_1.a6_1 || this.l7_1 || this.k7_1)
        this.p7_1 = this.q7_1;
      this.h7_1.a6_1 = stage;
      evaluate(this, 0.0);
    }
  };
  protoOf(Companion).q8 = function (advanced) {
    if (this.k7_1)
      return Unit_instance;
    this.n7_1 = 0.0;
    this.o7_1 = advanced;
    evaluate(this, 0.0);
  };
  protoOf(Companion).r8 = function (quiet, reduced) {
    if (this.k7_1 === quiet && this.l7_1 === reduced)
      return Unit_instance;
    this.k7_1 = quiet;
    this.l7_1 = reduced;
    this.s8();
    if (quiet) {
      play(this, Move_QUIET_getInstance());
    } else if (this.i7_1.equals(Move_QUIET_getInstance())) {
      play(this, Move_IDLE_getInstance());
    }
    if (reduced) {
      this.r7_1.x5();
      this.s7_1.x5();
      this.t7_1.x5();
      this.u7_1.x5();
      this.v7_1.x5();
    }
    evaluate(this, 0.0);
  };
  protoOf(Companion).t8 = function (action) {
    if (this.k7_1 || !this.j7_1.equals(Contact_FREE_getInstance()))
      return Unit_instance;
    this.e8_1 = action.equals(Move_LOOK_getInstance()) ? -1.0 : 1.0;
    play(this, action);
    this.c8_1 = this.w7_1 + 37.0 + this.m7_1.j5() * 12.0;
    evaluate(this, 0.0);
  };
  protoOf(Companion).u8 = function (x, y) {
    return !part(this, x, y).equals(Move_LOOK_getInstance());
  };
  protoOf(Companion).v8 = function (x, y) {
    if (!this.j7_1.equals(Contact_FREE_getInstance()) || this.k7_1 || this.l7_1 || !this.i7_1.equals(Move_IDLE_getInstance()) || !(0.0 <= x ? x <= 1536.0 : false) || !(0.0 <= y ? y <= 1024.0 : false))
      return Unit_instance;
    this.f8_1 = x;
    this.g8_1 = y;
    this.l8_1 = this.w7_1 + 0.8;
  };
  protoOf(Companion).w8 = function (x, y) {
    if (this.k7_1 || !isFinite(x) || !isFinite(y) || !(0.0 <= x ? x <= 1536.0 : false) || !(0.0 <= y ? y <= 1024.0 : false))
      return this.i7_1;
    if (!this.j7_1.equals(Contact_FREE_getInstance()))
      return this.i7_1;
    this.j7_1 = fingerRule(this.j7_1, Finger_DOWN_getInstance());
    this.k8_1 = 0.0;
    this.j8_1 = 0.0;
    this.e8_1 = x < this.h7_1.y5_1 ? -1.0 : 1.0;
    this.f8_1 = x;
    this.g8_1 = y;
    this.h8_1 = y;
    this.i8_1 = x;
    var target = part(this, x, y);
    var justWoke = this.i7_1.equals(Move_NAP_getInstance()) || this.i7_1.equals(Move_YAWN_getInstance());
    this.n8_1 = !target.equals(Move_CHEEK_getInstance()) || justWoke ? 0 : this.w7_1 - this.m8_1 < 0.65 ? this.n8_1 + 1 | 0 : 1;
    this.m8_1 = this.w7_1;
    this.c8_1 = this.w7_1 + 35.0 + this.m7_1.j5() * 14.0;
    var action = justWoke ? Move_WAKE_getInstance() : this.n8_1 >= 3 && target.equals(Move_CHEEK_getInstance()) ? Move_TICKLE_getInstance() : target;
    play(this, action);
    if (!this.l7_1) {
      var tmp = this.s7_1;
      switch (action.s_1) {
        case 8:
        case 10:
        case 14:
        case 11:
          tmp.v5_1 = 2.15;
          break;
        default:
          tmp.v5_1 = 0.84;
          break;
      }
      this.t7_1.v5_1 = (action.equals(Move_GLASSES_getInstance()) ? 10.7 : 3.7) * this.e8_1;
    }
    evaluate(this, 0.0);
    return action;
  };
  protoOf(Companion).x8 = function (x, y) {
    if (this.j7_1.equals(Contact_FREE_getInstance()) || this.k7_1 || !isFinite(x) || !isFinite(y))
      return this.i7_1;
    var dx = coerceIn(x, 0.0, 1536.0) - this.f8_1;
    var tmp = this;
    var tmp_0 = this.j8_1;
    // Inline function 'kotlin.math.abs' call
    tmp.j8_1 = tmp_0 + Math.abs(dx);
    this.f8_1 = coerceIn(x, 0.0, 1536.0);
    this.g8_1 = coerceIn(y, 0.0, 1024.0);
    if (this.i7_1.equals(Move_GLASSES_getInstance())) {
      if (!this.l7_1)
        this.t7_1.v5_1 = coerceIn(this.t7_1.v5_1 + dx * 0.008, -5.8, 5.8);
      return this.i7_1;
    }
    var tmp_1;
    if (!this.i7_1.equals(Move_LOOK_getInstance()) && this.j8_1 >= 50.0) {
      // Inline function 'kotlin.math.abs' call
      var x_0 = y - this.h8_1;
      tmp_1 = Math.abs(x_0) < 260.0;
    } else {
      tmp_1 = false;
    }
    if (tmp_1) {
      if (!this.j7_1.equals(Contact_PETTING_getInstance())) {
        this.j7_1 = fingerRule(this.j7_1, Finger_STROKE_getInstance());
        play(this, Move_PET_getInstance());
      }
      if (!this.l7_1)
        this.t7_1.v5_1 = coerceIn(this.t7_1.v5_1 + dx * 0.018, -8.0, 8.0);
      if (this.x7_1 > 1.75)
        this.x7_1 = 0.41;
    }
    return this.i7_1;
  };
  protoOf(Companion).y8 = function () {
    if (this.j7_1.equals(Contact_FREE_getInstance()))
      return Unit_instance;
    this.j7_1 = fingerRule(this.j7_1, Finger_UP_getInstance());
    if (this.i7_1.equals(Move_PET_getInstance())) {
      var tmp = this;
      var tmp0 = this.y7_1;
      // Inline function 'kotlin.math.min' call
      var b = this.x7_1 + 1.15;
      tmp.y7_1 = Math.min(tmp0, b);
    }
    if (this.i7_1.equals(Move_GLASSES_getInstance()) && this.x7_1 > 0.2 && !this.l7_1) {
      this.y7_1 = this.x7_1 + 0.86;
      this.t7_1.v5_1 = coerceIn(-this.t7_1.u5_1 * 19, -8.8, 8.8);
    }
  };
  protoOf(Companion).s8 = function () {
    if (!this.j7_1.equals(Contact_FREE_getInstance())) {
      this.j7_1 = fingerRule(this.j7_1, Finger_CANCEL_getInstance());
      this.n8_1 = 0;
      play(this, Move_IDLE_getInstance());
    }
    this.j8_1 = 0.0;
  };
  protoOf(Companion).z8 = function (seconds) {
    if (!isFinite(seconds) || seconds < 0)
      return this.h7_1;
    // Inline function 'kotlin.math.min' call
    var interval = Math.min(seconds, 0.12);
    do {
      var tmp2 = interval;
      // Inline function 'kotlin.math.min' call
      var b = 1.0 / 90.0;
      var dt = Math.min(tmp2, b);
      this.w7_1 = this.w7_1 + dt;
      this.x7_1 = this.x7_1 + dt;
      if (!this.j7_1.equals(Contact_FREE_getInstance())) {
        this.k8_1 = this.k8_1 + dt;
        if (this.k8_1 >= 0.43 && this.i7_1.equals(Move_PAT_getInstance())) {
          this.j7_1 = fingerRule(this.j7_1, Finger_STROKE_getInstance());
          play(this, Move_PET_getInstance());
        }
        if (this.x7_1 >= this.y7_1 - 0.38 && this.o8_1.j(this.i7_1))
          this.x7_1 = this.y7_1 - 0.38;
      }
      if (this.w7_1 >= this.z7_1) {
        this.a8_1 = this.w7_1;
        this.z7_1 = this.w7_1 + (this.m7_1.g5(5) === 0 ? 0.35 : 2.4 + this.m7_1.j5() * 3.3);
      }
      if (this.x7_1 >= this.y7_1) {
        if (this.i7_1.equals(Move_YAWN_getInstance())) {
          play(this, Move_NAP_getInstance());
        } else if (this.i7_1.equals(Move_NAP_getInstance())) {
          play(this, Move_WAKE_getInstance());
          this.c8_1 = this.w7_1 + 43.0;
        } else {
          play(this, Move_IDLE_getInstance());
        }
      }
      if (!this.k7_1 && !this.l7_1 && this.j7_1.equals(Contact_FREE_getInstance()) && this.i7_1.equals(Move_IDLE_getInstance()) && this.w7_1 >= this.b8_1) {
        this.d8_1 = this.d8_1 + 1 | 0;
        this.e8_1 = (this.d8_1 % 2 | 0) === 0 ? -1.0 : 1.0;
        if (this.w7_1 >= this.c8_1) {
          play(this, Move_YAWN_getInstance());
        } else {
          var action;
          switch (this.d8_1 % 6 | 0) {
            case 0:
            case 2:
            case 4:
              action = Move_LOOK_getInstance();
              break;
            case 1:
              action = Move_STRETCH_getInstance();
              break;
            case 3:
              action = Move_WAVE_getInstance();
              break;
            default:
              action = Move_KICK_getInstance();
              break;
          }
          this.f8_1 = this.e8_1 < 0 ? 191.0 : 1180.0;
          this.g8_1 = (this.d8_1 % 3 | 0) === 0 ? 335.0 : 489.0;
          play(this, action);
        }
      }
      evaluate(this, dt);
      interval = interval - dt;
    }
     while (interval > 1.0E-7);
    return this.h7_1;
  };
  function Move_IDLE_getInstance() {
    Move_initEntries();
    return Move_IDLE_instance;
  }
  function Move_ARRIVE_getInstance() {
    Move_initEntries();
    return Move_ARRIVE_instance;
  }
  function Move_LOOK_getInstance() {
    Move_initEntries();
    return Move_LOOK_instance;
  }
  function Move_STRETCH_getInstance() {
    Move_initEntries();
    return Move_STRETCH_instance;
  }
  function Move_WAVE_getInstance() {
    Move_initEntries();
    return Move_WAVE_instance;
  }
  function Move_YAWN_getInstance() {
    Move_initEntries();
    return Move_YAWN_instance;
  }
  function Move_NAP_getInstance() {
    Move_initEntries();
    return Move_NAP_instance;
  }
  function Move_WAKE_getInstance() {
    Move_initEntries();
    return Move_WAKE_instance;
  }
  function Move_PAT_getInstance() {
    Move_initEntries();
    return Move_PAT_instance;
  }
  function Move_PET_getInstance() {
    Move_initEntries();
    return Move_PET_instance;
  }
  function Move_CHEEK_getInstance() {
    Move_initEntries();
    return Move_CHEEK_instance;
  }
  function Move_TICKLE_getInstance() {
    Move_initEntries();
    return Move_TICKLE_instance;
  }
  function Move_GLASSES_getInstance() {
    Move_initEntries();
    return Move_GLASSES_instance;
  }
  function Move_HIGH_FIVE_getInstance() {
    Move_initEntries();
    return Move_HIGH_FIVE_instance;
  }
  function Move_JUMP_getInstance() {
    Move_initEntries();
    return Move_JUMP_instance;
  }
  function Move_KICK_getInstance() {
    Move_initEntries();
    return Move_KICK_instance;
  }
  function Move_SIP_getInstance() {
    Move_initEntries();
    return Move_SIP_instance;
  }
  function Move_WALK_getInstance() {
    Move_initEntries();
    return Move_WALK_instance;
  }
  function Move_REST_getInstance() {
    Move_initEntries();
    return Move_REST_instance;
  }
  function Move_RISE_getInstance() {
    Move_initEntries();
    return Move_RISE_instance;
  }
  function Move_EAT_getInstance() {
    Move_initEntries();
    return Move_EAT_instance;
  }
  function Move_GIFT_getInstance() {
    Move_initEntries();
    return Move_GIFT_instance;
  }
  function Move_QUIET_getInstance() {
    Move_initEntries();
    return Move_QUIET_instance;
  }
  function drawScholar(_this__u8e3s4, p, faceB, bow, night, shades, winter) {
    bow = bow === VOID ? false : bow;
    night = night === VOID ? false : night;
    shades = shades === VOID ? false : shades;
    winter = winter === VOID ? false : winter;
    var shade = coerceIn(1.0 - p.g6_1 / 233.0, 0.22, 1.0);
    // Inline function 'studio.roky.ddong.pet.layer' call
    var x = 714.0 + (p.y5_1 - 714.0) * 0.94;
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(x, 851.0);
    if (!(0.0 === 0.0)) {
      _this__u8e3s4.c9(0.0);
    }
    _this__u8e3s4.d9(p.b6_1, 0.29 * p.b6_1);
    var inductionVariable = 0;
    if (inductionVariable <= 5)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        dot(_this__u8e3s4, 0.0, 0.0, 186.0 - imul(16, i), 121.0 - imul(10, i), 4926752, 0.068 * shade);
      }
       while (inductionVariable <= 5);
    _this__u8e3s4.e9();
    var tmp6 = p.y5_1;
    // Inline function 'studio.roky.ddong.pet.layer' call
    var y = p.f6_1;
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(tmp6, y);
    if (!(0.0 === 0.0)) {
      _this__u8e3s4.c9(0.0);
    }
    _this__u8e3s4.d9(p.i6_1, p.j6_1);
    if (p.a6_1 >= 4) {
      // Inline function 'studio.roky.ddong.pet.layer' call
      var angle = p.h6_1 * 0.62;
      _this__u8e3s4.a9();
      _this__u8e3s4.b9(0.0, 0.0);
      if (!(angle === 0.0)) {
        _this__u8e3s4.c9(angle);
      }
      cloak(_this__u8e3s4, p);
      _this__u8e3s4.e9();
    }
    // Inline function 'studio.roky.ddong.pet.sides' call
    var s = -1.0;
    leg(_this__u8e3s4, p, s);
    leg(_this__u8e3s4, p, 1.0);
    // Inline function 'studio.roky.ddong.pet.layer' call
    var angle_0 = p.h6_1;
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(0.0, 0.0);
    if (!(angle_0 === 0.0)) {
      _this__u8e3s4.c9(angle_0);
    }
    if (p.a6_1 === 1) {
      bag(_this__u8e3s4, p);
    }
    var tmp0 = p.e6_1;
    // Inline function 'kotlin.math.max' call
    var b = p.y6_1;
    var grip = Math.max(tmp0, b);
    // Inline function 'studio.roky.ddong.pet.sides' call
    var s_0 = -1.0;
    arm(_this__u8e3s4, p, s_0, grip, false);
    arm(_this__u8e3s4, p, 1.0, grip, false);
    torso(_this__u8e3s4, p);
    if (bow) {
      // Inline function 'studio.roky.ddong.pet.layer' call
      var y_0 = -39.0;
      _this__u8e3s4.a9();
      _this__u8e3s4.b9(0.0, y_0);
      if (!(0.0 === 0.0)) {
        _this__u8e3s4.c9(0.0);
      }
      _this__u8e3s4.d9(0.72, 0.72);
      ribbon(_this__u8e3s4, p);
      _this__u8e3s4.e9();
    }
    scholarHead(_this__u8e3s4, p, faceB, shades, VOID, winter);
    if (p.a6_1 === 5 && grip < 0.01) {
      diploma(_this__u8e3s4, p);
    }
    if (p.y6_1 > 0.005) {
      var tmp10 = -15.0;
      // Inline function 'studio.roky.ddong.pet.layer' call
      var y_1 = -153.0;
      _this__u8e3s4.a9();
      _this__u8e3s4.b9(tmp10, y_1);
      if (!(0.0 === 0.0)) {
        _this__u8e3s4.c9(0.0);
      }
      water(_this__u8e3s4, p);
      _this__u8e3s4.e9();
    }
    if (p.e6_1 > 0.005) {
      var tmp15 = -9.0;
      // Inline function 'studio.roky.ddong.pet.layer' call
      var y_2 = -159.0;
      _this__u8e3s4.a9();
      _this__u8e3s4.b9(tmp15, y_2);
      if (!(0.0 === 0.0)) {
        _this__u8e3s4.c9(0.0);
      }
      carrot(_this__u8e3s4, p);
      _this__u8e3s4.e9();
    }
    // Inline function 'studio.roky.ddong.pet.sides' call
    var s_1 = -1.0;
    arm(_this__u8e3s4, p, s_1, grip, true);
    arm(_this__u8e3s4, p, 1.0, grip, true);
    if (night) {
      dot(_this__u8e3s4, 50.0, 35.0, 8.0, 4.0, 14410492, 0.52);
    }
    _this__u8e3s4.e9();
    _this__u8e3s4.e9();
    if (!p.g7_1) {
      effects(_this__u8e3s4, p);
    }
  }
  function leg(_this__u8e3s4, p, side) {
    // Inline function 'kotlin.math.max' call
    var a = p.w6_1 * side;
    var kick = Math.max(a, 0.0);
    var stride = p.a7_1.equals(Move_WALK_getInstance()) ? p.w6_1 * side : kick * 0.75;
    var origin = 43 * side;
    var dx = 13 * side + 28 * stride + 21 * kick * side;
    var dy = 93.0 - 51 * kick - p.g6_1 * 0.115;
    var bare = p.a6_1 === 0;
    var hip = 127.0;
    // Inline function 'studio.roky.ddong.pet.layer' call
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(origin, hip);
    if (!(0.0 === 0.0)) {
      _this__u8e3s4.c9(0.0);
    }
    _this__u8e3s4.f9();
    M(_this__u8e3s4, -28, 0);
    _this__u8e3s4.g9(-29.0 - 6 * kick, 32.0, dx - 20, dy - 1);
    _this__u8e3s4.g9(dx, dy + 14, dx + 20, dy);
    _this__u8e3s4.g9(26.0 + 9 * kick, 26.0, 29.0, -4.0);
    paintShade(_this__u8e3s4, dx - 4, dy - 22, 75.0, bare ? 16769992 : 5465228, bare ? 15373160 : 1977158, bare ? 14257256 : 2504549, 2.2);
    // Inline function 'studio.roky.ddong.pet.layer' call
    var angle = side * kick * 0.35;
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(dx, dy);
    if (!(angle === 0.0)) {
      _this__u8e3s4.c9(angle);
    }
    _this__u8e3s4.d9(side, 1.0);
    _this__u8e3s4.f9();
    M(_this__u8e3s4, -20, -12);
    Q(_this__u8e3s4, -26, 18, -17, 25);
    C(_this__u8e3s4, -5, 37, 41, 37, 45, 20);
    Q(_this__u8e3s4, 48, 9, 28, 1);
    L(_this__u8e3s4, 17, -14);
    if (bare) {
      _this__u8e3s4.j9(4.0, -4.0, 47.0, 16769992, 16099969);
      _this__u8e3s4.f9();
      M(_this__u8e3s4, -20, 0);
      C(_this__u8e3s4, -26, 34, -16, 33, 10, 33);
      Q(_this__u8e3s4, 45, 33, 45, 20);
      Q(_this__u8e3s4, 46, 10, 27, 1);
      _this__u8e3s4.i9(13270108, 2.5, 0.75);
      var inductionVariable = 0;
      if (inductionVariable <= 2)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          _this__u8e3s4.f9();
          _this__u8e3s4.k9(6 + i * 12.0, 20.0 - i);
          _this__u8e3s4.g9(11 + i * 12.0, 25.0, 10 + i * 12.0, 31.0 - imul(i, 2));
          _this__u8e3s4.i9(12810328, 2.0, 0.7);
        }
         while (inductionVariable <= 2);
    } else {
      paintShade(_this__u8e3s4, -6.0, -7.0, 54.0, p.a6_1 < 3 ? 16776950 : 7099214, p.a6_1 < 3 ? 10794169 : 2169639, 4532529, 3.9);
      _this__u8e3s4.f9();
      M(_this__u8e3s4, -19, 22);
      Q(_this__u8e3s4, 19, 32, 43, 18);
      _this__u8e3s4.h9(p.a6_1 > 2 ? 2234401 : 2504549, 6.3);
      _this__u8e3s4.f9();
      M(_this__u8e3s4, 2, 1);
      L(_this__u8e3s4, 19, -3);
      M(_this__u8e3s4, 10, 8);
      L(_this__u8e3s4, 27, 4);
      _this__u8e3s4.i9(16773581, 3.1, 0.9);
    }
    _this__u8e3s4.e9();
    _this__u8e3s4.e9();
  }
  function pants(_this__u8e3s4, p) {
    _this__u8e3s4.f9();
    M(_this__u8e3s4, -76, 52);
    Q(_this__u8e3s4, -92, 91, -92, 139);
    Q(_this__u8e3s4, -70, 154, -8, 149);
    L(_this__u8e3s4, 0, 121);
    L(_this__u8e3s4, 7, 149);
    Q(_this__u8e3s4, 70, 154, 92, 139);
    Q(_this__u8e3s4, 93, 98, 76, 54);
    paintShade(_this__u8e3s4, -27.0, 100.0, 104.0, p.a6_1 === 2 ? 10645568 : 3753851, p.a6_1 === 2 ? 5584415 : 1450821, 2433076, 3.1);
    _this__u8e3s4.f9();
    M(_this__u8e3s4, 0, 94);
    L(_this__u8e3s4, 0, 119);
    M(_this__u8e3s4, -82, 137);
    Q(_this__u8e3s4, -56, 146, -12, 140);
    M(_this__u8e3s4, 12, 140);
    Q(_this__u8e3s4, 42, 148, 84, 136);
    _this__u8e3s4.i9(7767716, 2.2, 0.48);
    if (p.a6_1 > 0)
      return Unit_instance;
    var inductionVariable = 0;
    if (inductionVariable <= 12)
      $l$loop: do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var x = -80.0 + 26.0 * (i % 7 | 0) + (i >= 7 ? 10 : 0);
        var y = 95.0 + imul(i / 7 | 0, 31) + imul(i % 2 | 0, 10);
        var tmp;
        if (x > 33 && y > 102) {
          tmp = true;
        } else {
          var tmp_0;
          // Inline function 'kotlin.math.abs' call
          if (Math.abs(x) < 8) {
            tmp_0 = y > 120;
          } else {
            tmp_0 = false;
          }
          tmp = tmp_0;
        }
        if (tmp)
          continue $l$loop;
        star(_this__u8e3s4, x, y, 7.7, 16764770, 0.98, 0.29 * i);
      }
       while (inductionVariable <= 12);
    // Inline function 'studio.roky.ddong.pet.layer' call
    var angle = -0.16;
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(57.0, 120.0);
    if (!(angle === 0.0)) {
      _this__u8e3s4.c9(angle);
    }
    dot(_this__u8e3s4, -5.0, 0.0, 10.0, 12.0, 16753546);
    dot(_this__u8e3s4, 5.0, 0.0, 10.0, 12.0, 16749957);
    dot(_this__u8e3s4, 0.0, 4.0, 11.0, 10.0, 16754840);
    dot(_this__u8e3s4, 4.5, -12.0, 6.5, 3.5, 9419862);
    dot(_this__u8e3s4, -7.0, 0.0, 1.7, 1.9, 5647649);
    dot(_this__u8e3s4, 7.0, 0.0, 1.7, 1.9, 5647649);
    _this__u8e3s4.f9();
    M(_this__u8e3s4, -3, 4);
    Q(_this__u8e3s4, 0, 9, 3, 4);
    _this__u8e3s4.h9(5647649, 1.85);
    _this__u8e3s4.e9();
  }
  function torso(_this__u8e3s4, p) {
    pants(_this__u8e3s4, p);
    var tier = p.a6_1;
    var base;
    switch (tier) {
      case 1:
        base = 6858634;
        break;
      case 2:
        base = 14264173;
        break;
      case 4:
      case 5:
        base = 3295605;
        break;
      default:
        base = 16776700;
        break;
    }
    var shade;
    switch (tier) {
      case 1:
        shade = 3109723;
        break;
      case 2:
        shade = 10512445;
        break;
      case 4:
      case 5:
        shade = 1384765;
        break;
      default:
        shade = 14276578;
        break;
    }
    var tail;
    switch (tier) {
      case 2:
        tail = 116;
        break;
      case 3:
        tail = 135;
        break;
      case 4:
      case 5:
        tail = 168;
        break;
      default:
        tail = 77;
        break;
    }
    _this__u8e3s4.f9();
    M(_this__u8e3s4, -42, -116);
    L(_this__u8e3s4, 42, -116);
    L(_this__u8e3s4, 50, -26);
    L(_this__u8e3s4, -50, -26);
    paintShade(_this__u8e3s4, -8.0, -40.0, 86.0, 16766392, 13333334, 12746589, 2.6);
    _this__u8e3s4.f9();
    M(_this__u8e3s4, -41, -88);
    Q(_this__u8e3s4, -64, -88, -71, -80);
    Q(_this__u8e3s4, -61, -45, -72, -27);
    Q(_this__u8e3s4, -67, 18, -84, tail);
    Q(_this__u8e3s4, 0, tail + 18 | 0, 84, tail);
    Q(_this__u8e3s4, 69, 27, 72, -27);
    Q(_this__u8e3s4, 63, -43, 71, -80);
    Q(_this__u8e3s4, 63, -86, 41, -88);
    C(_this__u8e3s4, 41, -36, -41, -36, -41, -88);
    paintShade(_this__u8e3s4, -13.0, -3.0, 141.0, base, shade, tier === 0 || tier === 3 ? 11244428 : 4339266, 2.8);
    _this__u8e3s4.f9();
    M(_this__u8e3s4, -48, -84);
    C(_this__u8e3s4, -43, -32, 43, -32, 48, -84);
    _this__u8e3s4.i9(tier < 4 ? 13551304 : 16762963, 3.2, 0.76);
    _this__u8e3s4.f9();
    M(_this__u8e3s4, -78, tail - 6 | 0);
    Q(_this__u8e3s4, 0, tail + 11 | 0, 78, tail - 6 | 0);
    _this__u8e3s4.i9(tier < 4 ? 16578791 : 16762963, 3.8, 0.87);
    if (tier === 0) {
      _this__u8e3s4.f9();
      M(_this__u8e3s4, -66, -69);
      Q(_this__u8e3s4, -62, -36, -72, -21);
      M(_this__u8e3s4, 66, -69);
      Q(_this__u8e3s4, 62, -36, 72, -21);
      M(_this__u8e3s4, -67, 43);
      Q(_this__u8e3s4, -32, 61, 0, 54);
      M(_this__u8e3s4, 39, 25);
      Q(_this__u8e3s4, 63, 26, 72, 14);
      _this__u8e3s4.i9(14010828, 4.1, 0.48);
      return Unit_instance;
    }
    if (tier === 1) {
      // Inline function 'studio.roky.ddong.pet.sides' call
      var s = -1.0;
      // Inline function 'studio.roky.ddong.pet.layer' call
      _this__u8e3s4.a9();
      _this__u8e3s4.b9(0.0, 0.0);
      if (!(0.0 === 0.0)) {
        _this__u8e3s4.c9(0.0);
      }
      _this__u8e3s4.d9(s, 1.0);
      _this__u8e3s4.f9();
      M(_this__u8e3s4, 61, -75);
      Q(_this__u8e3s4, 41, -39, 53, 16);
      _this__u8e3s4.h9(5912357, 14.0);
      _this__u8e3s4.h9(11696200, 10.8);
      _this__u8e3s4.f9();
      M(_this__u8e3s4, 44, -1);
      L(_this__u8e3s4, 60, -3);
      _this__u8e3s4.h9(16767883, 5.7);
      _this__u8e3s4.f9();
      M(_this__u8e3s4, 0, -47);
      L(_this__u8e3s4, 21, -26);
      L(_this__u8e3s4, 47, -74);
      L(_this__u8e3s4, 35, -84);
      paintShape(_this__u8e3s4, 16775666, 7824479, 2.5);
      _this__u8e3s4.e9();
      // Inline function 'studio.roky.ddong.pet.layer' call
      _this__u8e3s4.a9();
      _this__u8e3s4.b9(0.0, 0.0);
      if (!(0.0 === 0.0)) {
        _this__u8e3s4.c9(0.0);
      }
      _this__u8e3s4.d9(1.0, 1.0);
      _this__u8e3s4.f9();
      M(_this__u8e3s4, 61, -75);
      Q(_this__u8e3s4, 41, -39, 53, 16);
      _this__u8e3s4.h9(5912357, 14.0);
      _this__u8e3s4.h9(11696200, 10.8);
      _this__u8e3s4.f9();
      M(_this__u8e3s4, 44, -1);
      L(_this__u8e3s4, 60, -3);
      _this__u8e3s4.h9(16767883, 5.7);
      _this__u8e3s4.f9();
      M(_this__u8e3s4, 0, -47);
      L(_this__u8e3s4, 21, -26);
      L(_this__u8e3s4, 47, -74);
      L(_this__u8e3s4, 35, -84);
      paintShape(_this__u8e3s4, 16775666, 7824479, 2.5);
      _this__u8e3s4.e9();
      star(_this__u8e3s4, 0.0, 18.0, 20.0, 16762963);
      return Unit_instance;
    }
    _this__u8e3s4.f9();
    M(_this__u8e3s4, -36, -62);
    L(_this__u8e3s4, 0, 16);
    L(_this__u8e3s4, 36, -62);
    paintShape(_this__u8e3s4, tier >= 4 ? 15985630 : 2314087, 3354951, 2.0);
    // Inline function 'studio.roky.ddong.pet.sides' call
    var s_0 = -1.0;
    // Inline function 'studio.roky.ddong.pet.layer' call
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(0.0, 0.0);
    if (!(0.0 === 0.0)) {
      _this__u8e3s4.c9(0.0);
    }
    _this__u8e3s4.d9(s_0, 1.0);
    _this__u8e3s4.f9();
    M(_this__u8e3s4, 45, -75);
    L(_this__u8e3s4, 60, -29);
    L(_this__u8e3s4, 40, -23);
    L(_this__u8e3s4, 52, -9);
    L(_this__u8e3s4, 0, 45);
    paintShade(_this__u8e3s4, 34.0, -39.0, 89.0, tier >= 4 ? 12396856 : base, tier >= 4 ? 7871538 : shade, tier >= 4 ? 16761964 : 8414037, 3.3);
    if (tier >= 4) {
      _this__u8e3s4.f9();
      M(_this__u8e3s4, 13, 38);
      L(_this__u8e3s4, 23, 163);
      _this__u8e3s4.h9(16762963, 4.1);
    }
    _this__u8e3s4.e9();
    // Inline function 'studio.roky.ddong.pet.layer' call
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(0.0, 0.0);
    if (!(0.0 === 0.0)) {
      _this__u8e3s4.c9(0.0);
    }
    _this__u8e3s4.d9(1.0, 1.0);
    _this__u8e3s4.f9();
    M(_this__u8e3s4, 45, -75);
    L(_this__u8e3s4, 60, -29);
    L(_this__u8e3s4, 40, -23);
    L(_this__u8e3s4, 52, -9);
    L(_this__u8e3s4, 0, 45);
    paintShade(_this__u8e3s4, 34.0, -39.0, 89.0, tier >= 4 ? 12396856 : base, tier >= 4 ? 7871538 : shade, tier >= 4 ? 16761964 : 8414037, 3.3);
    if (tier >= 4) {
      _this__u8e3s4.f9();
      M(_this__u8e3s4, 13, 38);
      L(_this__u8e3s4, 23, 163);
      _this__u8e3s4.h9(16762963, 4.1);
    }
    _this__u8e3s4.e9();
    var inductionVariable = 0;
    if (inductionVariable <= 2)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        dot(_this__u8e3s4, 0.0, 47.0 + imul(23, i), 4.7, 4.7, tier === 3 ? 8094857 : 16762963);
      }
       while (inductionVariable <= 2);
    if (tier === 2) {
      _this__u8e3s4.f9();
      M(_this__u8e3s4, -59, -60);
      L(_this__u8e3s4, 60, 97);
      _this__u8e3s4.h9(5320483, 17.0);
      _this__u8e3s4.h9(10375217, 11.0);
      // Inline function 'studio.roky.ddong.pet.layer' call
      var angle = -0.56;
      _this__u8e3s4.a9();
      _this__u8e3s4.b9(46.0, 61.0);
      if (!(angle === 0.0)) {
        _this__u8e3s4.c9(angle);
      }
      _this__u8e3s4.f9();
      M(_this__u8e3s4, 0, 17);
      L(_this__u8e3s4, 0, 49);
      _this__u8e3s4.h9(5518379, 9.0);
      oval(_this__u8e3s4, 0.0, 0.0, 23.0, 23.0);
      _this__u8e3s4.l9(13367807, 0.82);
      _this__u8e3s4.h9(5454123, 8.6);
      _this__u8e3s4.h9(16762963, 4.8);
      _this__u8e3s4.f9();
      M(_this__u8e3s4, -13, -1);
      Q(_this__u8e3s4, -11, -12, 1, -13);
      _this__u8e3s4.h9(16777215, 4.1);
      _this__u8e3s4.e9();
    }
    if (tier === 3) {
      _this__u8e3s4.f9();
      M(_this__u8e3s4, 26, 18);
      L(_this__u8e3s4, 68, 18);
      L(_this__u8e3s4, 67, 58);
      L(_this__u8e3s4, 28, 58);
      paintShape(_this__u8e3s4, 15726070, 11510688, 2.9);
      _this__u8e3s4.f9();
      M(_this__u8e3s4, 36, 18);
      L(_this__u8e3s4, 38, 1);
      _this__u8e3s4.h9(12268353, 5.5);
      heart(_this__u8e3s4, 47.0, 38.0, 12.5, 1.0);
    }
    if (tier >= 4) {
      // Inline function 'studio.roky.ddong.pet.layer' call
      var y = -37.0;
      _this__u8e3s4.a9();
      _this__u8e3s4.b9(0.0, y);
      if (!(0.0 === 0.0)) {
        _this__u8e3s4.c9(0.0);
      }
      oval(_this__u8e3s4, 0.0, 0.0, 25.0, 23.0);
      paintShade(_this__u8e3s4, -5.0, -11.0, 28.0, 16775874, 14256935, 5647649, 3.4);
      if (tier === 4) {
        star(_this__u8e3s4, 0.0, 0.0, 17.0, 12143154);
      } else {
        oval(_this__u8e3s4, 0.0, 0.0, 16.0, 15.0);
        paintShade(_this__u8e3s4, -6.0, -6.0, 23.0, 12381178, 1270209, 11033635, 2.0);
        dot(_this__u8e3s4, -6.0, -7.0, 5.2, 4.1, 16775666, 0.94);
      }
      _this__u8e3s4.e9();
    }
  }
  function bag(_this__u8e3s4, p) {
    // Inline function 'studio.roky.ddong.pet.layer' call
    var angle = p.w6_1 * 0.07;
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(0.0, 16.0);
    if (!(angle === 0.0)) {
      _this__u8e3s4.c9(angle);
    }
    oval(_this__u8e3s4, 0.0, 0.0, 101.0, 99.0);
    paintShade(_this__u8e3s4, -47.0, -22.0, 127.0, 16433513, 11759152, 7160360, 4.0);
    _this__u8e3s4.e9();
  }
  function cloak(_this__u8e3s4, p) {
    // Inline function 'kotlin.math.sin' call
    var x = p.d7_1 * 3.4;
    var flutter = 12 * Math.sin(x) + p.w6_1 * 28;
    var long = p.a6_1 === 5;
    var bottom = long ? 218.0 : 156.0;
    var tmp3 = -60.0;
    // Inline function 'studio.roky.ddong.pet.layer' call
    var angle = -p.h6_1 * 0.53;
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(0.0, tmp3);
    if (!(angle === 0.0)) {
      _this__u8e3s4.c9(angle);
    }
    _this__u8e3s4.f9();
    M(_this__u8e3s4, -68, -66);
    _this__u8e3s4.m9(-120.0, -12.0, -132.0 + flutter, bottom * 0.63, -174.0 + flutter, bottom);
    _this__u8e3s4.g9(-127.0 + flutter, bottom + 71, 4.0, bottom + 32);
    _this__u8e3s4.g9(128.0 + flutter, bottom + 74, 178.0 + flutter, bottom);
    _this__u8e3s4.g9(126.0 + flutter, bottom * 0.28, 74.0, -65.0);
    paintShade(_this__u8e3s4, -126.0, 47.0, 246.0, long ? 14762821 : 5530777, long ? 7606565 : 1714250, 4725035, 5.3);
    // Inline function 'studio.roky.ddong.pet.sides' call
    var s = -1.0;
    _this__u8e3s4.f9();
    _this__u8e3s4.k9(s * 70, -49.0);
    _this__u8e3s4.g9(s * 110, bottom * 0.23, s * 156 + flutter, bottom);
    _this__u8e3s4.g9(s * 126 + flutter, bottom + 28, s * 79 + flutter, bottom + 28);
    _this__u8e3s4.h9(16762963, 5.2);
    if (long) {
      star(_this__u8e3s4, s * 135 + flutter, bottom - 5, 11.0, 16762963, 0.82);
    }
    _this__u8e3s4.f9();
    _this__u8e3s4.k9(1.0 * 70, -49.0);
    _this__u8e3s4.g9(1.0 * 110, bottom * 0.23, 1.0 * 156 + flutter, bottom);
    _this__u8e3s4.g9(1.0 * 126 + flutter, bottom + 28, 1.0 * 79 + flutter, bottom + 28);
    _this__u8e3s4.h9(16762963, 5.2);
    if (long) {
      star(_this__u8e3s4, 1.0 * 135 + flutter, bottom - 5, 11.0, 16762963, 0.82);
    }
    _this__u8e3s4.e9();
  }
  function diploma(_this__u8e3s4, p) {
    var tmp1 = -62.0;
    // Inline function 'studio.roky.ddong.pet.layer' call
    var angle = -0.23 + p.w6_1 * 0.14;
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(tmp1, 82.0);
    if (!(angle === 0.0)) {
      _this__u8e3s4.c9(angle);
    }
    _this__u8e3s4.f9();
    M(_this__u8e3s4, -34, -47);
    L(_this__u8e3s4, 34, -47);
    L(_this__u8e3s4, 34, 44);
    L(_this__u8e3s4, -34, 44);
    paintShape(_this__u8e3s4, 2387043, 4337965, 4.5);
    _this__u8e3s4.f9();
    M(_this__u8e3s4, -27, -40);
    L(_this__u8e3s4, 26, -40);
    L(_this__u8e3s4, 26, 37);
    L(_this__u8e3s4, -27, 37);
    _this__u8e3s4.n9();
    _this__u8e3s4.h9(16762963, 2.5);
    star(_this__u8e3s4, 0.0, -1.0, 18.0, 16762963);
    _this__u8e3s4.e9();
  }
  function arm(_this__u8e3s4, p, s, grip, hand) {
    var raised = coerceIn((s < 0 ? p.u6_1 : p.v6_1) - 0.12, 0.0, 1.8) / 1.55;
    var lift = raised * (1.0 - grip);
    var angle = 0.08 + 2.86 * lift + (p.a7_1.equals(Move_WALK_getInstance()) ? s * 0.31 * p.w6_1 : 0.0);
    var ex = s * (106.0 + 67 * lift + 13 * grip);
    var ey = 18.0 - 45 * lift - 40 * grip;
    var tmp = s * 76;
    // Inline function 'kotlin.math.sin' call
    var wx = (ex + tmp * Math.sin(angle)) * (1 - grip) + s * 54 * grip;
    // Inline function 'kotlin.math.cos' call
    var tmp_0 = (ey + 89 * Math.cos(angle)) * (1 - grip);
    // Inline function 'kotlin.math.sin' call
    var x = p.d7_1 * 9;
    var wy = tmp_0 + (-79 + Math.sin(x) * 3) * grip;
    var t = p.a6_1;
    var clothed = t >= 2;
    if (!hand) {
      var light;
      switch (t) {
        case 2:
          light = 14659965;
          break;
        case 3:
          light = 16775666;
          break;
        case 4:
        case 5:
          light = 4741766;
          break;
        default:
          light = 16769992;
          break;
      }
      var low;
      switch (t) {
        case 2:
          low = 10840892;
          break;
        case 3:
          low = 12830421;
          break;
        case 4:
        case 5:
          low = 1384765;
          break;
        default:
          low = 15178095;
          break;
      }
      _this__u8e3s4.f9();
      _this__u8e3s4.k9(s * 56, -61.0);
      _this__u8e3s4.g9(s * 96, -49.0, ex, ey);
      _this__u8e3s4.o9(wx, wy);
      _this__u8e3s4.i9(clothed ? 5456203 : 12284245, clothed ? 67.0 : 55.0, 0.8);
      _this__u8e3s4.h9(low, clothed ? 63.0 : 52.0);
      _this__u8e3s4.i9(light, clothed ? 53.0 : 42.0, 0.83);
      _this__u8e3s4.i9(light, clothed ? 33.0 : 26.0, 0.62);
      if (t === 1) {
        _this__u8e3s4.f9();
        _this__u8e3s4.k9(s * 59, -65.0);
        _this__u8e3s4.o9(s * 85, -31.0);
        _this__u8e3s4.h9(4225119, 64.0);
        _this__u8e3s4.h9(7384199, 49.0);
      }
      if (t >= 4) {
        var tmp3 = wy - ey;
        // Inline function 'kotlin.math.atan2' call
        var x_0 = wx - ex;
        var a = Math.atan2(tmp3, x_0);
        // Inline function 'kotlin.math.cos' call
        var tmp8 = wx - 13 * Math.cos(a);
        // Inline function 'kotlin.math.sin' call
        // Inline function 'studio.roky.ddong.pet.layer' call
        var y = wy - 13 * Math.sin(a);
        _this__u8e3s4.a9();
        _this__u8e3s4.b9(tmp8, y);
        if (!(a === 0.0)) {
          _this__u8e3s4.c9(a);
        }
        _this__u8e3s4.f9();
        M(_this__u8e3s4, 0, -28);
        L(_this__u8e3s4, 0, 28);
        _this__u8e3s4.h9(16762963, 6.5);
        _this__u8e3s4.e9();
      }
      return Unit_instance;
    }
    var active = lift > 0.41 && grip < 0.3;
    var rotation = active ? s * (angle - 3.141592653589793) * 0.61 : grip > 0.3 ? -s * 0.74 : s * 0.18;
    // Inline function 'studio.roky.ddong.pet.layer' call
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(wx, wy);
    if (!(rotation === 0.0)) {
      _this__u8e3s4.c9(rotation);
    }
    _this__u8e3s4.d9(s, active || grip > 0.3 ? 1.0 : -1.0);
    if (active && !p.a7_1.equals(Move_TICKLE_getInstance())) {
      _this__u8e3s4.f9();
      M(_this__u8e3s4, -21, 14);
      Q(_this__u8e3s4, -36, 6, -35, -15);
      Q(_this__u8e3s4, -40, -33, -30, -34);
      Q(_this__u8e3s4, -23, -36, -18, -20);
      L(_this__u8e3s4, -19, -39);
      Q(_this__u8e3s4, -21, -52, -12, -52);
      Q(_this__u8e3s4, -5, -53, -5, -37);
      L(_this__u8e3s4, -3, -46);
      Q(_this__u8e3s4, 0, -60, 8, -57);
      Q(_this__u8e3s4, 14, -55, 11, -35);
      Q(_this__u8e3s4, 15, -50, 23, -47);
      Q(_this__u8e3s4, 31, -45, 23, -27);
      Q(_this__u8e3s4, 34, -43, 39, -35);
      Q(_this__u8e3s4, 45, -28, 29, -7);
      Q(_this__u8e3s4, 26, 19, 12, 21);
      _this__u8e3s4.n9();
      _this__u8e3s4.j9(-3.0, -23.0, 50.0, 16769992, 16169100);
      _this__u8e3s4.i9(12020306, 2.7, 0.71);
      _this__u8e3s4.f9();
      M(_this__u8e3s4, -20, -17);
      Q(_this__u8e3s4, -3, -22, 5, -4);
      _this__u8e3s4.i9(15042149, 2.1, 0.66);
    } else {
      _this__u8e3s4.f9();
      M(_this__u8e3s4, -24, 5);
      Q(_this__u8e3s4, -33, -28, -14, -38);
      Q(_this__u8e3s4, 8, -49, 23, -31);
      Q(_this__u8e3s4, 35, -12, 23, 11);
      _this__u8e3s4.j9(-6.0, -19.0, 40.0, 16769992, 16234632);
      _this__u8e3s4.i9(12744020, 2.0, 0.63);
      oval(_this__u8e3s4, -16.0, -21.0, 11.0, 18.0);
      _this__u8e3s4.j9(-18.0, -27.0, 23.0, 16769992, 15707011);
    }
    _this__u8e3s4.e9();
  }
  function ribbon(_this__u8e3s4, p) {
    var tmp1 = p.l6_1 * 6;
    // Inline function 'studio.roky.ddong.pet.layer' call
    var angle = -0.05 - p.h6_1 * 0.48;
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(tmp1, 0.0);
    if (!(angle === 0.0)) {
      _this__u8e3s4.c9(angle);
    }
    var _iterator__ex2g4s = listOf([-1.0, 1.0]).e();
    while (_iterator__ex2g4s.f()) {
      var s = _iterator__ex2g4s.g();
      // Inline function 'studio.roky.ddong.pet.layer' call
      var angle_0 = s * 0.09;
      _this__u8e3s4.a9();
      _this__u8e3s4.b9(0.0, 0.0);
      if (!(angle_0 === 0.0)) {
        _this__u8e3s4.c9(angle_0);
      }
      _this__u8e3s4.d9(s, 1.0);
      _this__u8e3s4.f9();
      _this__u8e3s4.k9(3.0, 0.0);
      _this__u8e3s4.g9(57.0, 20.0, 62.0, 46.0);
      _this__u8e3s4.g9(29.0, 47.0, 2.0, 10.0);
      _this__u8e3s4.n9();
      _this__u8e3s4.p9(6524528);
      _this__u8e3s4.h9(4089169, 3.2);
      _this__u8e3s4.f9();
      _this__u8e3s4.k9(8.0, -8.0);
      _this__u8e3s4.m9(58.0, -45.0, 82.0, -37.0, 73.0, 6.0);
      _this__u8e3s4.g9(70.0, 39.0, 6.0, 9.0);
      _this__u8e3s4.n9();
      _this__u8e3s4.j9(44.0, -14.0, 47.0, 11523497, 5478263);
      _this__u8e3s4.h9(3959127, 3.8);
      dot(_this__u8e3s4, 44.0, -10.0, 6.6, 6.6, 16774105);
      dot(_this__u8e3s4, 57.0, 8.0, 4.9, 4.9, 16774105);
      _this__u8e3s4.e9();
    }
    oval(_this__u8e3s4, 0.0, 0.0, 17.0, 15.0);
    _this__u8e3s4.p9(6458982);
    _this__u8e3s4.h9(3959127, 4.7);
    dot(_this__u8e3s4, -4.0, -5.0, 4.7, 3.1, 16575948, 0.58);
    _this__u8e3s4.e9();
  }
  function water(_this__u8e3s4, p) {
    var tmp = 132.0 - p.y6_1 * 144;
    // Inline function 'kotlin.math.sin' call
    var x = p.d7_1 * 9.1;
    var y = tmp + Math.sin(x) * 4;
    // Inline function 'studio.roky.ddong.pet.layer' call
    var angle = -0.11 + p.y6_1 * 0.14;
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(20.0, y);
    if (!(angle === 0.0)) {
      _this__u8e3s4.c9(angle);
    }
    var amount = coerceIn(p.y6_1, 0.0, 1.0);
    _this__u8e3s4.d9(amount, amount);
    _this__u8e3s4.f9();
    _this__u8e3s4.k9(-68.0, 0.0);
    _this__u8e3s4.o9(-53.0, 113.0);
    _this__u8e3s4.g9(-1.0, 135.0, 53.0, 113.0);
    _this__u8e3s4.o9(68.0, 0.0);
    _this__u8e3s4.n9();
    _this__u8e3s4.l9(14022904, 0.96);
    _this__u8e3s4.h9(4553337, 6.7);
    _this__u8e3s4.f9();
    var level = 25 + 58 * p.c7_1;
    _this__u8e3s4.k9(-50.0, level);
    _this__u8e3s4.g9(0.0, level + 13, 51.0, level);
    _this__u8e3s4.o9(44.0, 107.0);
    _this__u8e3s4.g9(0.0, 123.0, -44.0, 107.0);
    _this__u8e3s4.n9();
    _this__u8e3s4.l9(6404810, 0.93);
    oval(_this__u8e3s4, 0.0, 0.0, 68.0, 12.0);
    _this__u8e3s4.p9(15728635);
    _this__u8e3s4.h9(4553337, 5.8);
    _this__u8e3s4.f9();
    _this__u8e3s4.k9(-38.0, 24.0);
    _this__u8e3s4.o9(-32.0, 83.0);
    _this__u8e3s4.i9(16777215, 9.0, 0.85);
    _this__u8e3s4.e9();
  }
  function effects(_this__u8e3s4, p) {
    var t = p.b7_1;
    if (p.c6_1 > 0.0) {
      var inductionVariable = 0;
      var last = p.d6_1 ? 4 : 1;
      if (inductionVariable <= last)
        $l$loop: do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var d = (i % 2 | 0) === 0 ? 1.0 : -1.0;
          var v = coerceIn((p.c6_1 - 0.085 * i) / 0.62, 0.0, 1.0);
          // Inline function 'kotlin.math.sin' call
          var x = v * 3.141592653589793;
          var alpha = Math.sin(x);
          if (alpha <= 0.001)
            continue $l$loop;
          var tmp = p.y5_1;
          // Inline function 'kotlin.math.sin' call
          var x_0 = v * 3.141592653589793 + i;
          var x_1 = tmp + d * (280 + 39 * Math.sin(x_0) + imul(20, i));
          var y = p.f6_1 - 78 - 258 * v;
          heart(_this__u8e3s4, x_1, y, 23 + 23 * alpha, alpha);
        }
         while (!(i === last));
    }
    switch (p.a7_1.s_1) {
      case 8:
      case 9:
      case 18:
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= 2)
          do {
            var i_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var u = (t - i_0 * 0.27) / 1.5;
            if (0.0 <= u ? u <= 1.0 : false) {
              var tmp_0 = p.y5_1 + (-270.0 + imul(i_0, 66));
              // Inline function 'kotlin.math.sin' call
              var x_2 = 8 * u;
              var tmp_1 = tmp_0 + 13 * Math.sin(x_2);
              var tmp_2 = p.f6_1 - 252.0 - u * 164;
              // Inline function 'kotlin.math.sin' call
              var x_3 = u * 3.141592653589793;
              var tmp_3 = 22.0 + 14 * Math.sin(x_3);
              // Inline function 'kotlin.math.sin' call
              var x_4 = 3.141592653589793 * u;
              var tmp$ret$4 = Math.sin(x_4);
              heart(_this__u8e3s4, tmp_1, tmp_2, tmp_3, coerceAtLeast(tmp$ret$4, 0.0));
            }
          }
           while (inductionVariable_0 <= 2);
        break;
      case 6:
        var inductionVariable_1 = 0;
        if (inductionVariable_1 <= 2)
          do {
            var i_1 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var u_0 = (t * 0.52 + i_1 * 0.33) % 1.0;
            // Inline function 'kotlin.math.sin' call
            var x_5 = u_0 * 3.141592653589793;
            var a = Math.sin(x_5);
            var tmp7 = p.y5_1 - 209 - 76 * u_0;
            var tmp8 = p.f6_1 - 241 - 178 * u_0;
            // Inline function 'studio.roky.ddong.pet.layer' call
            var angle = 0.08 + u_0 * 0.24;
            _this__u8e3s4.a9();
            _this__u8e3s4.b9(tmp7, tmp8);
            if (!(angle === 0.0)) {
              _this__u8e3s4.c9(angle);
            }
            var r = 11 + 13 * u_0;
            _this__u8e3s4.f9();
            _this__u8e3s4.k9(-r, -r);
            _this__u8e3s4.o9(r, -r);
            _this__u8e3s4.o9(-r, r);
            _this__u8e3s4.o9(r, r);
            _this__u8e3s4.i9(4417932, 7.2, a);
            _this__u8e3s4.e9();
          }
           while (inductionVariable_1 <= 2);
        break;
      case 10:
      case 13:
      case 12:
        var u_1 = coerceIn(t / 0.61, 0.0, 1.0);
        if (u_1 >= 1.0)
          return Unit_instance;
        var color = p.a7_1.equals(Move_GLASSES_getInstance()) ? 16760902 : 16775135;
        var inductionVariable_2 = 0;
        if (inductionVariable_2 <= 6)
          do {
            var i_2 = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            var a_0 = 2 * 3.141592653589793 * i_2 / 7;
            var amp = 24.0 + u_1 * 89;
            _this__u8e3s4.f9();
            var tmp_4 = p.e7_1;
            // Inline function 'kotlin.math.cos' call
            var tmp_5 = tmp_4 + amp * Math.cos(a_0);
            var tmp_6 = p.f7_1;
            // Inline function 'kotlin.math.sin' call
            var tmp$ret$9 = Math.sin(a_0);
            _this__u8e3s4.k9(tmp_5, tmp_6 + amp * tmp$ret$9);
            var tmp_7 = p.e7_1;
            var tmp_8 = amp + 23;
            // Inline function 'kotlin.math.cos' call
            var tmp_9 = tmp_7 + tmp_8 * Math.cos(a_0);
            var tmp_10 = p.f7_1;
            var tmp_11 = amp + 23;
            // Inline function 'kotlin.math.sin' call
            var tmp$ret$11 = Math.sin(a_0);
            _this__u8e3s4.o9(tmp_9, tmp_10 + tmp_11 * tmp$ret$11);
            _this__u8e3s4.i9(color, 8.0, 1.0 - u_1);
          }
           while (inductionVariable_2 <= 6);
        break;
      case 21:
      case 14:
      case 7:
      case 11:
        var u_2 = coerceIn(t / 1.33, 0.0, 1.0);
        if (u_2 >= 1.0)
          return Unit_instance;
        var inductionVariable_3 = 0;
        if (inductionVariable_3 <= 6)
          do {
            var i_3 = inductionVariable_3;
            inductionVariable_3 = inductionVariable_3 + 1 | 0;
            var sign = (i_3 % 2 | 0) === 0 ? -1 : 1;
            var x_6 = p.y5_1 + sign * (224 + u_2 * (132 + imul(i_3, 16) | 0));
            var tmp_12 = 557.0 - imul(86, i_3 % 4 | 0);
            // Inline function 'kotlin.math.sin' call
            var x_7 = u_2 * 3.141592653589793;
            var y_0 = tmp_12 - Math.sin(x_7) * (164 - imul(i_3, 11) | 0) + u_2 * 50;
            var tmp_13 = 14.0 + 6.0 * (i_3 % 3 | 0);
            // Inline function 'kotlin.math.sin' call
            var x_8 = u_2 * 3.141592653589793;
            var r_0 = tmp_13 * Math.sin(x_8);
            star(_this__u8e3s4, x_6, y_0, r_0, (i_3 % 2 | 0) === 0 ? 16774319 : 16758084, 1.0 - u_2 * 0.44, t * 2.7);
            // Inline function 'kotlin.math.sin' call
            var x_9 = u_2 * 3.141592653589793;
            var tmp$ret$14 = Math.sin(x_9);
            _this__u8e3s4.i9(11362856, 3.0, tmp$ret$14 * 0.66);
          }
           while (inductionVariable_3 <= 6);
        break;
      default:
        break;
    }
  }
  function carrot(_this__u8e3s4, p) {
    var bite = coerceIn(p.e6_1, 0.0, 1.0);
    var tmp;
    if (p.g7_1) {
      tmp = 0.0;
    } else {
      // Inline function 'kotlin.math.sin' call
      var x = p.b7_1 * 4.4;
      // Inline function 'kotlin.math.abs' call
      var x_0 = Math.sin(x);
      tmp = Math.abs(x_0);
    }
    var chew = tmp;
    var taken = p.c7_1 > 0.7 ? 2 : p.c7_1 > 0.43 ? 1 : 0;
    var top = 20.0 + imul(taken, 26);
    var tmp4 = 121.0 - 103 * bite + chew * 15 - imul(taken, 17);
    // Inline function 'studio.roky.ddong.pet.layer' call
    var angle = -0.21 + chew * 0.09;
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(16.0, tmp4);
    if (!(angle === 0.0)) {
      _this__u8e3s4.c9(angle);
    }
    _this__u8e3s4.d9(bite, bite);
    var inductionVariable = -1;
    if (inductionVariable <= 1)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'studio.roky.ddong.pet.layer' call
        var angle_0 = 0.65 * i;
        _this__u8e3s4.a9();
        _this__u8e3s4.b9(0.0, 94.0);
        if (!(angle_0 === 0.0)) {
          _this__u8e3s4.c9(angle_0);
        }
        oval(_this__u8e3s4, 0.0, 37.0, 16.0, 41.0);
        _this__u8e3s4.p9(i === 0 ? 8041799 : 10340940);
        _this__u8e3s4.h9(5404209, 4.9);
        _this__u8e3s4.e9();
      }
       while (inductionVariable <= 1);
    _this__u8e3s4.f9();
    _this__u8e3s4.k9(-51.0, 64.0);
    if (taken === 0) {
      _this__u8e3s4.g9(-10.0, -53.0, 7.0, -36.0);
      _this__u8e3s4.g9(31.0, -7.0, 51.0, 64.0);
    } else {
      _this__u8e3s4.o9(-29.0 - imul(taken, 4), -42.0 + top);
      _this__u8e3s4.g9(-17.0, -18.0 + top, -5.0, -38.0 + top);
      _this__u8e3s4.g9(10.0, -22.0 + top, 31.0 + imul(taken, 3), -40.0 + top);
      _this__u8e3s4.o9(51.0, 64.0);
    }
    _this__u8e3s4.g9(64.0, 111.0, 0.0, 109.0);
    _this__u8e3s4.g9(-64.0, 107.0, -51.0, 64.0);
    _this__u8e3s4.j9(-18.0, 64.0, 85.0, 16764768, 16412715);
    _this__u8e3s4.h9(11356196, 6.0);
    _this__u8e3s4.f9();
    _this__u8e3s4.k9(-38.0, 45.0);
    _this__u8e3s4.o9(-8.0, 48.0);
    _this__u8e3s4.k9(21.0, 65.0);
    _this__u8e3s4.o9(47.0, 62.0);
    _this__u8e3s4.h9(13917985, 5.4);
    _this__u8e3s4.e9();
  }
  function drawRoomActor(_this__u8e3s4, p, faceB, bow, pillow_0, night, shades, winter, condition, ending) {
    if (pillow_0) {
      pillow(_this__u8e3s4);
    }
    var t = p.d7_1;
    var motion = p.g7_1 || p.a7_1.equals(Move_QUIET_getInstance()) ? 0.0 : 1.0;
    // Inline function 'kotlin.math.sin' call
    var x = t * 3.7;
    var u = Math.sin(x) * motion;
    // Inline function 'kotlin.math.cos' call
    var x_0 = t * 4.4;
    var v = Math.cos(x_0) * motion;
    if (ending == null) {
      if (condition.equals(Condition_GHOST_getInstance()) && !p.a7_1.equals(Move_QUIET_getInstance())) {
        ghost(_this__u8e3s4, p, faceB, shades);
      } else {
        drawScholar(_this__u8e3s4, p, faceB, bow, night, shades, winter);
        if (condition.equals(Condition_SULK_getInstance()) && !p.a7_1.equals(Move_QUIET_getInstance())) {
          grumble(_this__u8e3s4, p);
        }
      }
      return Unit_instance;
    }
    switch (ending == null ? -1 : ending.s_1) {
      case 7:
        ghost(_this__u8e3s4, p, faceB, shades);
        break;
      case 0:
        var inductionVariable = 0;
        if (inductionVariable <= 3)
          do {
            var i = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            // Inline function 'kotlin.math.sin' call
            var x_1 = t * 5.3 + i * 1.7;
            var shift = Math.sin(x_1) * motion;
            var x_2 = 277 + i * 324.0;
            var tmp5 = 810.0 + 38 * shift;
            // Inline function 'studio.roky.ddong.pet.layer' call
            var angle = 0.096 * shift;
            _this__u8e3s4.a9();
            _this__u8e3s4.b9(x_2, tmp5);
            if (!(angle === 0.0)) {
              _this__u8e3s4.c9(angle);
            }
            _this__u8e3s4.d9(0.59, 0.59);
            _this__u8e3s4.b9(-714.0, -850.0);
            drawScholar(_this__u8e3s4, p, faceB, i === 0, VOID, i === 2, i === 1);
            _this__u8e3s4.e9();
            star(_this__u8e3s4, x_2, 243.0 + shift * 29, 27.0, 16762963, 1.0, i + 0.2 * shift);
            _this__u8e3s4.h9(11560997, 4.0);
          }
           while (inductionVariable <= 3);
        break;
      case 1:
        cooler(_this__u8e3s4, p, faceB, shades);
        break;
      case 2:
        var tmp;
        if (motion > 0.0) {
          // Inline function 'kotlin.math.sin' call
          var x_3 = t * 1.97;
          tmp = 302 * Math.sin(x_3);
        } else {
          tmp = 60.0;
        }

        var stride = tmp;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= 6)
          do {
            var i_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var x_4 = 178.0 + (imul(i_0, 63) % 141 | 0) + stride * 0.25;
            var y = 433.0 + imul(i_0, 56);
            _this__u8e3s4.f9();
            _this__u8e3s4.k9(x_4, y);
            _this__u8e3s4.o9(x_4 + 151 + 41 * v, y);
            _this__u8e3s4.i9(16775130, 14.0 - i_0, 0.92);
          }
           while (inductionVariable_0 <= 6);
        // Inline function 'studio.roky.ddong.pet.layer' call

        _this__u8e3s4.a9();
        _this__u8e3s4.b9(stride, 0.0);
        if (!(0.0 === 0.0)) {
          _this__u8e3s4.c9(0.0);
        }

        drawScholar(_this__u8e3s4, p, faceB, VOID, VOID, true);
        _this__u8e3s4.e9();
        _this__u8e3s4.f9();
        M(_this__u8e3s4, 122, 549);
        _this__u8e3s4.g9(741.0, 778 + 49 * u, 1422.0, 512.0);
        _this__u8e3s4.i9(11281953, 33.0, 0.93);
        _this__u8e3s4.h9(16475206, 22.0);
        var inductionVariable_1 = 0;
        if (inductionVariable_1 <= 6)
          do {
            var i_1 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var tmp_0 = 201 + i_1 * 182.0;
            // Inline function 'kotlin.math.sin' call
            var x_5 = i_1 * 0.55;
            var tmp$ret$8 = Math.sin(x_5);
            star(_this__u8e3s4, tmp_0, 570 + 94 * tmp$ret$8 + 19 * u, 13.0, 16771993);
          }
           while (inductionVariable_1 <= 6);
        break;
      case 3:
        var altitude = 158 + 124 * u;
        dot(_this__u8e3s4, 716.0, 873.0, 210.0, 36.0, 6826526, 0.22);
        var inductionVariable_2 = 0;
        if (inductionVariable_2 <= 5)
          do {
            var j = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            var y_0 = 870 - altitude * j / 5;
            oval(_this__u8e3s4, 716.0, y_0, 86.0, 14 + 5 * v);
            _this__u8e3s4.h9(3687264, 22.0);
            _this__u8e3s4.h9(10997732, 10.0);
          }
           while (inductionVariable_2 <= 5);
        // Inline function 'studio.roky.ddong.pet.layer' call

        var y_1 = 854 - altitude;
        _this__u8e3s4.a9();
        _this__u8e3s4.b9(716.0, y_1);
        if (!(0.0 === 0.0)) {
          _this__u8e3s4.c9(0.0);
        }

        _this__u8e3s4.d9(0.69, 0.69);
        _this__u8e3s4.b9(-714.0, -850.0);
        drawScholar(_this__u8e3s4, p, faceB, true);
        _this__u8e3s4.e9();
        oval(_this__u8e3s4, 716.0, 854 - altitude, 147.0, 27.0);
        paintShape(_this__u8e3s4, 3764826, 5647649, 6.7);
        break;
      case 4:
        carrotPresident(_this__u8e3s4, p, faceB);
        break;
      case 5:
        giantGlasses(_this__u8e3s4, p);
        break;
      case 6:
        drawScholar(_this__u8e3s4, p, faceB, false);
        var inductionVariable_3 = 0;
        if (inductionVariable_3 <= 25)
          do {
            var i_2 = inductionVariable_3;
            inductionVariable_3 = inductionVariable_3 + 1 | 0;
            var q = (i_2 * 0.619 + t * (0.28 + 0.02 * (i_2 % 4 | 0))) % 1;
            var x_6 = (i_2 % 2 | 0) === 0 ? 178.0 + (imul(i_2, 33) % 355 | 0) : 964.0 + (imul(i_2, 51) % 398 | 0);
            // Inline function 'kotlin.math.sin' call
            var x_7 = q * 11 + i_2;
            var tmp22 = x_6 + 29 * Math.sin(x_7);
            var tmp23 = 74 + 822 * q;
            // Inline function 'studio.roky.ddong.pet.layer' call
            var angle_0 = i_2 + t * 3;
            _this__u8e3s4.a9();
            _this__u8e3s4.b9(tmp22, tmp23);
            if (!(angle_0 === 0.0)) {
              _this__u8e3s4.c9(angle_0);
            }
            if ((i_2 % 4 | 0) === 0) {
              star(_this__u8e3s4, 0.0, 0.0, 23.0, 16762963);
            } else {
              _this__u8e3s4.f9();
              M(_this__u8e3s4, 0, -10);
              L(_this__u8e3s4, 0, 10);
              var tmp0_subject = i_2 % 3 | 0;
              _this__u8e3s4.h9(tmp0_subject === 0 ? 5220739 : tmp0_subject === 1 ? 12268353 : 16762963, 10.0);
            }
            _this__u8e3s4.e9();
          }
           while (inductionVariable_3 <= 25);
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
  }
  function ghost(_this__u8e3s4, p, faceB, shades) {
    var t = p.d7_1;
    // Inline function 'kotlin.math.sin' call
    var x = t * 2.35;
    var drift = Math.sin(x);
    dot(_this__u8e3s4, 719.0, 854.0, 181.0 + 24 * drift, 39.0, 5453929, 0.26);
    var tmp2 = p.y5_1;
    var tmp3 = 540.0 + 34 * drift - p.g6_1 * 0.29;
    // Inline function 'studio.roky.ddong.pet.layer' call
    var angle = p.h6_1;
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(tmp2, tmp3);
    if (!(angle === 0.0)) {
      _this__u8e3s4.c9(angle);
    }
    // Inline function 'studio.roky.ddong.pet.sides' call
    var s = -1.0;
    var tmp2_0 = s * 112;
    // Inline function 'kotlin.math.sin' call
    var x_0 = t * 6.4;
    // Inline function 'studio.roky.ddong.pet.layer' call
    var angle_0 = s * (0.15 * Math.sin(x_0) + 0.16);
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(tmp2_0, 7.0);
    if (!(angle_0 === 0.0)) {
      _this__u8e3s4.c9(angle_0);
    }
    _this__u8e3s4.d9(s, 1.0);
    _this__u8e3s4.f9();
    M(_this__u8e3s4, 0, 6);
    C(_this__u8e3s4, 88, -132, 231, -144, 177, -83);
    Q(_this__u8e3s4, 238, -79, 153, -22);
    Q(_this__u8e3s4, 216, -9, 130, 19);
    Q(_this__u8e3s4, 117, 81, 8, 53);
    paintShade(_this__u8e3s4, 116.0, -97.0, 175.0, 16777215, 11193830, 5861784, 5.4);
    _this__u8e3s4.f9();
    M(_this__u8e3s4, 11, 42);
    Q(_this__u8e3s4, 60, 52, 114, -30);
    _this__u8e3s4.h9(9681627, 5.1);
    _this__u8e3s4.e9();
    var tmp2_1 = 1.0 * 112;
    // Inline function 'kotlin.math.sin' call
    var x_1 = t * 6.4;
    // Inline function 'studio.roky.ddong.pet.layer' call
    var angle_1 = 1.0 * (0.15 * Math.sin(x_1) + 0.16);
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(tmp2_1, 7.0);
    if (!(angle_1 === 0.0)) {
      _this__u8e3s4.c9(angle_1);
    }
    _this__u8e3s4.d9(1.0, 1.0);
    _this__u8e3s4.f9();
    M(_this__u8e3s4, 0, 6);
    C(_this__u8e3s4, 88, -132, 231, -144, 177, -83);
    Q(_this__u8e3s4, 238, -79, 153, -22);
    Q(_this__u8e3s4, 216, -9, 130, 19);
    Q(_this__u8e3s4, 117, 81, 8, 53);
    paintShade(_this__u8e3s4, 116.0, -97.0, 175.0, 16777215, 11193830, 5861784, 5.4);
    _this__u8e3s4.f9();
    M(_this__u8e3s4, 11, 42);
    Q(_this__u8e3s4, 60, 52, 114, -30);
    _this__u8e3s4.h9(9681627, 5.1);
    _this__u8e3s4.e9();
    _this__u8e3s4.f9();
    M(_this__u8e3s4, 0, -178);
    C(_this__u8e3s4, -185, -163, -113, -4, -174, 169);
    _this__u8e3s4.g9(-156.0, 214.0, -117.0 + drift * 19, 173.0);
    _this__u8e3s4.g9(-67.0, 138.0, -49.0, 192.0 + 11 * drift);
    Q(_this__u8e3s4, -5, 236, 31, 181);
    _this__u8e3s4.g9(54.0, 147.0, 103.0, 192.0 - 10 * drift);
    Q(_this__u8e3s4, 185, 226, 160, 152);
    C(_this__u8e3s4, 113, -11, 143, -163, 0, -178);
    _this__u8e3s4.n9();
    _this__u8e3s4.q9(-39.0, 17.0, 226.0, 16580351, 11460077, 0.89);
    _this__u8e3s4.h9(5334920, 7.4);
    // Inline function 'studio.roky.ddong.pet.layer' call
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(0.0, 61.0);
    if (!(0.0 === 0.0)) {
      _this__u8e3s4.c9(0.0);
    }
    _this__u8e3s4.d9(0.86, 0.86);
    scholarHead(_this__u8e3s4, p, faceB, shades, false);
    _this__u8e3s4.e9();
    heart(_this__u8e3s4, 0.0, 50.0, 32.0, 0.88);
    oval(_this__u8e3s4, 0.0, -372.0 + 8 * drift, 108.0, 16.0);
    _this__u8e3s4.h9(11824167, 17.0);
    _this__u8e3s4.h9(16771939, 10.0);
    var inductionVariable = 0;
    if (inductionVariable <= 5)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var h = (t * 0.5 + i * 0.17) % 1.0;
        var x_2 = (i % 2 | 0) === 0 ? -223.0 : 233.0;
        // Inline function 'kotlin.math.sin' call
        var x_3 = h * 5 + i;
        var tmp = x_2 + 33 * Math.sin(x_3);
        var tmp_0 = 136 - 408 * h;
        // Inline function 'kotlin.math.sin' call
        var x_4 = 3.141592653589793 * h;
        var tmp$ret$13 = Math.sin(x_4);
        star(_this__u8e3s4, tmp, tmp_0, 18.0, 16383999, tmp$ret$13, h);
      }
       while (inductionVariable <= 5);
    _this__u8e3s4.e9();
  }
  function grumble(_this__u8e3s4, p) {
    var tmp2 = p.y5_1 - 230;
    var tmp = p.f6_1 - 327;
    // Inline function 'kotlin.math.sin' call
    var x = p.d7_1 * 2.8;
    var tmp3 = tmp + 9 * Math.sin(x);
    // Inline function 'studio.roky.ddong.pet.layer' call
    var angle = -0.25;
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(tmp2, tmp3);
    if (!(angle === 0.0)) {
      _this__u8e3s4.c9(angle);
    }
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        oval(_this__u8e3s4, 16.0 * i, 0.0, 20.0, 32.0);
        _this__u8e3s4.h9(3681605, 6.4);
        _this__u8e3s4.c9(0.54);
      }
       while (inductionVariable <= 3);
    _this__u8e3s4.e9();
  }
  function cooler(_this__u8e3s4, p, faceB, shades) {
    var t = p.d7_1;
    // Inline function 'kotlin.math.sin' call
    var x = t * 2.0;
    // Inline function 'studio.roky.ddong.pet.layer' call
    var angle = Math.sin(x) * 0.03;
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(716.0, 549.0);
    if (!(angle === 0.0)) {
      _this__u8e3s4.c9(angle);
    }
    dot(_this__u8e3s4, 0.0, 343.0, 228.0, 46.0, 4532005, 0.22);
    _this__u8e3s4.f9();
    M(_this__u8e3s4, -174, -122);
    Q(_this__u8e3s4, -174, -177, -119, -177);
    L(_this__u8e3s4, 119, -177);
    Q(_this__u8e3s4, 174, -177, 174, -122);
    L(_this__u8e3s4, 174, 308);
    Q(_this__u8e3s4, 174, 353, 118, 353);
    L(_this__u8e3s4, -122, 353);
    Q(_this__u8e3s4, -174, 353, -174, 308);
    paintShade(_this__u8e3s4, -99.0, -73.0, 396.0, 16776951, 11654638, 3231593, 8.0);
    _this__u8e3s4.f9();
    M(_this__u8e3s4, -67, -152);
    L(_this__u8e3s4, -67, -211);
    Q(_this__u8e3s4, -194, -225, -191, -300);
    L(_this__u8e3s4, -184, -407);
    Q(_this__u8e3s4, -168, -481, 0, -476);
    Q(_this__u8e3s4, 187, -481, 187, -402);
    L(_this__u8e3s4, 191, -298);
    Q(_this__u8e3s4, 190, -232, 67, -202);
    L(_this__u8e3s4, 67, -152);
    paintShade(_this__u8e3s4, -45.0, -401.0, 225.0, 14088703, 6605298, 3231593, 7.6);
    var inductionVariable = 0;
    if (inductionVariable <= 6)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var h = (t * 0.46 + i * 0.31) % 1.0;
        oval(_this__u8e3s4, -146.0 + imul(i, 44), -266 - 144 * h, 10 + i * 1.4, 12 + i * 1.4);
        // Inline function 'kotlin.math.sin' call
        var x_0 = 3.141592653589793 * h;
        var tmp$ret$1 = Math.sin(x_0);
        _this__u8e3s4.i9(16777215, 6.0, tmp$ret$1);
      }
       while (inductionVariable <= 6);
    // Inline function 'studio.roky.ddong.pet.layer' call
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(0.0, 100.0);
    if (!(0.0 === 0.0)) {
      _this__u8e3s4.c9(0.0);
    }
    _this__u8e3s4.d9(0.72, 0.72);
    scholarHead(_this__u8e3s4, p, faceB, shades, false);
    _this__u8e3s4.e9();
    _this__u8e3s4.f9();
    M(_this__u8e3s4, -100, 152);
    L(_this__u8e3s4, 100, 152);
    _this__u8e3s4.h9(4683161, 101.0);
    // Inline function 'studio.roky.ddong.pet.sides' call
    var s = -1.0;
    var x_1 = s * 82;
    dot(_this__u8e3s4, x_1, 152.0, 30.0, 30.0, s < 0 ? 6801659 : 16152674);
    dot(_this__u8e3s4, x_1, 278.0, 48.0, 11.0, 4748953, 0.57);
    var d = (t * 1.63 + s * 0.13 + 1) % 1;
    dot(_this__u8e3s4, x_1, 191.0 + d * 84, 10.0, 13.0, 6671853, 0.96);
    var x_2 = 1.0 * 82;
    dot(_this__u8e3s4, x_2, 152.0, 30.0, 30.0, 1.0 < 0 ? 6801659 : 16152674);
    dot(_this__u8e3s4, x_2, 278.0, 48.0, 11.0, 4748953, 0.57);
    var d_0 = (t * 1.63 + 1.0 * 0.13 + 1) % 1;
    dot(_this__u8e3s4, x_2, 191.0 + d_0 * 84, 10.0, 13.0, 6671853, 0.96);
    _this__u8e3s4.e9();
  }
  function carrotPresident(_this__u8e3s4, p, faceB) {
    var t = p.d7_1;
    // Inline function 'kotlin.math.sin' call
    var x = t * 3.8;
    // Inline function 'studio.roky.ddong.pet.layer' call
    var angle = 0.077 * Math.sin(x);
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(714.0, 553.0);
    if (!(angle === 0.0)) {
      _this__u8e3s4.c9(angle);
    }
    dot(_this__u8e3s4, 0.0, 307.0, 205.0, 41.0, 6368538, 0.2);
    var inductionVariable = -2;
    if (inductionVariable <= 2)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp3 = -310.0;
        var tmp = i * 0.53;
        // Inline function 'kotlin.math.sin' call
        var x_0 = t * 3 + i;
        // Inline function 'studio.roky.ddong.pet.layer' call
        var angle_0 = tmp + 0.08 * Math.sin(x_0);
        _this__u8e3s4.a9();
        _this__u8e3s4.b9(0.0, tmp3);
        if (!(angle_0 === 0.0)) {
          _this__u8e3s4.c9(angle_0);
        }
        oval(_this__u8e3s4, 0.0, -70.0, 39.0, 99.0);
        paintShade(_this__u8e3s4, 0.0, -111.0, 112.0, 11197276, 5017924, 4351022, 6.1);
        _this__u8e3s4.e9();
      }
       while (inductionVariable <= 2);
    _this__u8e3s4.f9();
    M(_this__u8e3s4, 0, 337);
    C(_this__u8e3s4, -42, 340, -256, -47, -219, -213);
    C(_this__u8e3s4, -185, -377, 201, -382, 217, -215);
    C(_this__u8e3s4, 234, -40, 56, 342, 0, 337);
    paintShade(_this__u8e3s4, -86.0, -184.0, 347.0, 16758085, 16020530, 10897692, 8.4);
    var inductionVariable_0 = 0;
    if (inductionVariable_0 <= 4)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var s = (i_0 % 2 | 0) === 0 ? 1 : -1;
        _this__u8e3s4.f9();
        _this__u8e3s4.k9(s * (155 - i_0 * 30.0), 48.0 + imul(i_0, 45));
        _this__u8e3s4.o9(s * (103 - i_0 * 24.0), 57.0 + imul(i_0, 45));
        _this__u8e3s4.h9(13195296, 10.0);
      }
       while (inductionVariable_0 <= 4);
    // Inline function 'studio.roky.ddong.pet.layer' call
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(0.0, 64.0);
    if (!(0.0 === 0.0)) {
      _this__u8e3s4.c9(0.0);
    }
    _this__u8e3s4.d9(0.8, 0.8);
    scholarHead(_this__u8e3s4, p, faceB, false, false);
    _this__u8e3s4.e9();
    star(_this__u8e3s4, 0.0, 49.0, 52.0, 16376197);
    _this__u8e3s4.h9(14251303, 6.0);
    _this__u8e3s4.e9();
  }
  function giantGlasses(_this__u8e3s4, p) {
    var t = p.d7_1;
    // Inline function 'kotlin.math.sin' call
    var x = t * 5.9;
    var swing = Math.sin(x);
    dot(_this__u8e3s4, 714.0, 857.0, 282.0, 55.0, 5844773, 0.2);
    // Inline function 'kotlin.math.sin' call
    var x_0 = t * 4;
    var tmp5 = 511.0 + 19 * Math.sin(x_0);
    // Inline function 'kotlin.math.sin' call
    var x_1 = t * 3.6;
    // Inline function 'studio.roky.ddong.pet.layer' call
    var angle = Math.sin(x_1) * 0.12;
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(714.0, tmp5);
    if (!(angle === 0.0)) {
      _this__u8e3s4.c9(angle);
    }
    _this__u8e3s4.f9();
    M(_this__u8e3s4, -104, 0);
    Q(_this__u8e3s4, 0, -85, 104, 0);
    _this__u8e3s4.h9(5847077, 25.0);
    _this__u8e3s4.h9(16762963, 16.0);
    // Inline function 'studio.roky.ddong.pet.sides' call
    var s = -1.0;
    // Inline function 'studio.roky.ddong.pet.layer' call
    var x_2 = s * 179.0;
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(x_2, 0.0);
    if (!(0.0 === 0.0)) {
      _this__u8e3s4.c9(0.0);
    }
    _this__u8e3s4.f9();
    _this__u8e3s4.k9(0.0, 142.0);
    _this__u8e3s4.o9(36.0 * s, 263 + s * swing * 33);
    _this__u8e3s4.o9(79.0 * s, 266 + s * swing * 33);
    _this__u8e3s4.h9(3616565, 25.0);
    oval(_this__u8e3s4, 0.0, 0.0, 157.0, 146.0);
    _this__u8e3s4.q9(-42.0, -62.0, 216.0, 15268861, 7384529, 0.72);
    _this__u8e3s4.h9(3416099, 16.0);
    if (p.n6_1 > 0.5 || (p.o6_1 > 0.4 && s === p.t6_1)) {
      _this__u8e3s4.f9();
      M(_this__u8e3s4, -44, 9);
      Q(_this__u8e3s4, 0, -41, 44, 9);
      _this__u8e3s4.h9(2758165, 13.0);
    } else {
      dot(_this__u8e3s4, 23.0 * p.l6_1, 12.0, 42.0, 55.0, 2758165);
      dot(_this__u8e3s4, 12.0 + 23 * p.l6_1, -10.0, 14.0, 15.0, 16775666);
    }
    _this__u8e3s4.f9();
    M(_this__u8e3s4, -85, -82);
    Q(_this__u8e3s4, -34, -129, 40, -112);
    _this__u8e3s4.i9(16776952, 15.0, 0.82);
    _this__u8e3s4.e9();
    // Inline function 'studio.roky.ddong.pet.layer' call
    var x_3 = 1.0 * 179.0;
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(x_3, 0.0);
    if (!(0.0 === 0.0)) {
      _this__u8e3s4.c9(0.0);
    }
    _this__u8e3s4.f9();
    _this__u8e3s4.k9(0.0, 142.0);
    _this__u8e3s4.o9(36.0 * 1.0, 263 + 1.0 * swing * 33);
    _this__u8e3s4.o9(79.0 * 1.0, 266 + 1.0 * swing * 33);
    _this__u8e3s4.h9(3616565, 25.0);
    oval(_this__u8e3s4, 0.0, 0.0, 157.0, 146.0);
    _this__u8e3s4.q9(-42.0, -62.0, 216.0, 15268861, 7384529, 0.72);
    _this__u8e3s4.h9(3416099, 16.0);
    if (p.n6_1 > 0.5 || (p.o6_1 > 0.4 && 1.0 === p.t6_1)) {
      _this__u8e3s4.f9();
      M(_this__u8e3s4, -44, 9);
      Q(_this__u8e3s4, 0, -41, 44, 9);
      _this__u8e3s4.h9(2758165, 13.0);
    } else {
      dot(_this__u8e3s4, 23.0 * p.l6_1, 12.0, 42.0, 55.0, 2758165);
      dot(_this__u8e3s4, 12.0 + 23 * p.l6_1, -10.0, 14.0, 15.0, 16775666);
    }
    _this__u8e3s4.f9();
    M(_this__u8e3s4, -85, -82);
    Q(_this__u8e3s4, -34, -129, 40, -112);
    _this__u8e3s4.i9(16776952, 15.0, 0.82);
    _this__u8e3s4.e9();
    var tmp3 = -156.0;
    var tmp4 = -157.0;
    // Inline function 'studio.roky.ddong.pet.layer' call
    var angle_0 = -0.19;
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(tmp3, tmp4);
    if (!(angle_0 === 0.0)) {
      _this__u8e3s4.c9(angle_0);
    }
    _this__u8e3s4.d9(0.44, 0.44);
    _this__u8e3s4.b9(-615.0, -23.0);
    mortarboard(_this__u8e3s4, p);
    _this__u8e3s4.e9();
    _this__u8e3s4.f9();
    M(_this__u8e3s4, -31, 83);
    Q(_this__u8e3s4, 0, 126, 31, 83);
    _this__u8e3s4.h9(2758165, 14.0);
    _this__u8e3s4.e9();
  }
  function santa(_this__u8e3s4, p) {
    var tmp2 = -535.0;
    // Inline function 'studio.roky.ddong.pet.layer' call
    var angle = p.k6_1 * 0.17;
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(0.0, tmp2);
    if (!(angle === 0.0)) {
      _this__u8e3s4.c9(angle);
    }
    _this__u8e3s4.f9();
    M(_this__u8e3s4, -218, 79);
    C(_this__u8e3s4, -174, -125, 21, -217, 210, -103);
    Q(_this__u8e3s4, 268, -63, 254, 77);
    Q(_this__u8e3s4, 218, -9, 147, 7);
    L(_this__u8e3s4, 160, 74);
    paintShade(_this__u8e3s4, -26.0, -85.0, 194.0, 16276304, 10164265, 7873328, 7.0);
    _this__u8e3s4.f9();
    M(_this__u8e3s4, -215, 86);
    Q(_this__u8e3s4, -37, -6, 209, 70);
    _this__u8e3s4.h9(10043707, 92.0);
    _this__u8e3s4.h9(16775661, 83.0);
    // Inline function 'kotlin.math.sin' call
    var x = p.d7_1 * 4.8;
    var tmp$ret$0 = Math.sin(x);
    oval(_this__u8e3s4, 253.0, 106.0 + 18 * tmp$ret$0, 64.0, 62.0);
    paintShade(_this__u8e3s4, 220.0, 82.0, 78.0, 16777215, 16116186, 11830117, 4.6);
    _this__u8e3s4.e9();
  }
  var Condition_HAPPY_instance;
  var Condition_SULK_instance;
  var Condition_GHOST_instance;
  function valueOf_0(value) {
    switch (value) {
      case 'HAPPY':
        return Condition_HAPPY_getInstance();
      case 'SULK':
        return Condition_SULK_getInstance();
      case 'GHOST':
        return Condition_GHOST_getInstance();
      default:
        Condition_initEntries();
        THROW_IAE('No enum constant value.');
        break;
    }
  }
  var Condition_entriesInitialized;
  function Condition_initEntries() {
    if (Condition_entriesInitialized)
      return Unit_instance;
    Condition_entriesInitialized = true;
    Condition_HAPPY_instance = new Condition('HAPPY', 0);
    Condition_SULK_instance = new Condition('SULK', 1);
    Condition_GHOST_instance = new Condition('GHOST', 2);
  }
  function Condition(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var Ending_BUFFET_instance;
  var Ending_COOLER_instance;
  var Ending_MARATHON_instance;
  var Ending_SPRING_instance;
  var Ending_CARROT_instance;
  var Ending_GLASSES_instance;
  var Ending_DOCTOR_instance;
  var Ending_GHOST_instance;
  function values() {
    return [Ending_BUFFET_getInstance(), Ending_COOLER_getInstance(), Ending_MARATHON_getInstance(), Ending_SPRING_getInstance(), Ending_CARROT_getInstance(), Ending_GLASSES_getInstance(), Ending_DOCTOR_getInstance(), Ending_GHOST_getInstance()];
  }
  function get_entries() {
    if ($ENTRIES == null)
      $ENTRIES = enumEntries(values());
    return $ENTRIES;
  }
  var Ending_entriesInitialized;
  function Ending_initEntries() {
    if (Ending_entriesInitialized)
      return Unit_instance;
    Ending_entriesInitialized = true;
    Ending_BUFFET_instance = new Ending('BUFFET', 0, 1);
    Ending_COOLER_instance = new Ending('COOLER', 1, 2);
    Ending_MARATHON_instance = new Ending('MARATHON', 2, 4);
    Ending_SPRING_instance = new Ending('SPRING', 3, 8);
    Ending_CARROT_instance = new Ending('CARROT', 4, 16);
    Ending_GLASSES_instance = new Ending('GLASSES', 5, 32);
    Ending_DOCTOR_instance = new Ending('DOCTOR', 6, 64);
    Ending_GHOST_instance = new Ending('GHOST', 7, 128);
  }
  var $ENTRIES;
  function Ending(name, ordinal, bit) {
    Enum.call(this, name, ordinal);
    this.t9_1 = bit;
  }
  function story(idleDays) {
    return idleDays.z(new Long(7, 0)) >= 0 ? Condition_GHOST_getInstance() : idleDays.z(new Long(3, 0)) >= 0 ? Condition_SULK_getInstance() : Condition_HAPPY_getInstance();
  }
  function found(ending, total, daysForHabit, allToday, glasses, state) {
    var tmp;
    switch (ending.s_1) {
      case 0:
        tmp = allToday;
        break;
      case 1:
      case 2:
      case 3:
      case 4:
        tmp = daysForHabit.z(new Long(4, 0)) >= 0;
        break;
      case 5:
        tmp = (total.z(new Long(1, 0)) >= 0 && glasses >= 5);
        break;
      case 6:
        tmp = total.z(new Long(56, 0)) >= 0;
        break;
      case 7:
        tmp = state.equals(Condition_GHOST_getInstance());
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  }
  function rememberEnding(archive, ending, discovered) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(0 <= archive ? archive <= 255 : false)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return discovered ? archive | ending.t9_1 : archive;
  }
  function Condition_HAPPY_getInstance() {
    Condition_initEntries();
    return Condition_HAPPY_instance;
  }
  function Condition_SULK_getInstance() {
    Condition_initEntries();
    return Condition_SULK_instance;
  }
  function Condition_GHOST_getInstance() {
    Condition_initEntries();
    return Condition_GHOST_instance;
  }
  function Ending_BUFFET_getInstance() {
    Ending_initEntries();
    return Ending_BUFFET_instance;
  }
  function Ending_COOLER_getInstance() {
    Ending_initEntries();
    return Ending_COOLER_instance;
  }
  function Ending_MARATHON_getInstance() {
    Ending_initEntries();
    return Ending_MARATHON_instance;
  }
  function Ending_SPRING_getInstance() {
    Ending_initEntries();
    return Ending_SPRING_instance;
  }
  function Ending_CARROT_getInstance() {
    Ending_initEntries();
    return Ending_CARROT_instance;
  }
  function Ending_GLASSES_getInstance() {
    Ending_initEntries();
    return Ending_GLASSES_instance;
  }
  function Ending_DOCTOR_getInstance() {
    Ending_initEntries();
    return Ending_DOCTOR_instance;
  }
  function Ending_GHOST_getInstance() {
    Ending_initEntries();
    return Ending_GHOST_instance;
  }
  function Growth(hearts, stage, base, goal) {
    this.u9_1 = hearts;
    this.v9_1 = stage;
    this.w9_1 = base;
    this.x9_1 = goal;
  }
  protoOf(Growth).y9 = function () {
    return this.v9_1 === 5;
  };
  protoOf(Growth).z9 = function () {
    return this.y9() ? new Long(0, 0) : this.x9_1.b1(this.u9_1);
  };
  protoOf(Growth).aa = function () {
    return this.y9() ? new Long(0, 0) : this.u9_1.b1(this.w9_1);
  };
  protoOf(Growth).ba = function () {
    return this.x9_1.b1(this.w9_1);
  };
  protoOf(Growth).toString = function () {
    return 'Growth(hearts=' + this.u9_1.toString() + ', stage=' + this.v9_1 + ', base=' + this.w9_1.toString() + ', goal=' + this.x9_1.toString() + ')';
  };
  protoOf(Growth).hashCode = function () {
    var result = this.u9_1.hashCode();
    result = imul(result, 31) + this.v9_1 | 0;
    result = imul(result, 31) + this.w9_1.hashCode() | 0;
    result = imul(result, 31) + this.x9_1.hashCode() | 0;
    return result;
  };
  protoOf(Growth).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Growth))
      return false;
    var tmp0_other_with_cast = other instanceof Growth ? other : THROW_CCE();
    if (!this.u9_1.equals(tmp0_other_with_cast.u9_1))
      return false;
    if (!(this.v9_1 === tmp0_other_with_cast.v9_1))
      return false;
    if (!this.w9_1.equals(tmp0_other_with_cast.w9_1))
      return false;
    if (!this.x9_1.equals(tmp0_other_with_cast.x9_1))
      return false;
    return true;
  };
  function growth(hearts) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(hearts.z(new Long(0, 0)) >= 0)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return hearts.z(new Long(1, 0)) < 0 ? new Growth(hearts, 0, new Long(0, 0), new Long(1, 0)) : hearts.z(new Long(5, 0)) < 0 ? new Growth(hearts, 1, new Long(1, 0), new Long(5, 0)) : hearts.z(new Long(12, 0)) < 0 ? new Growth(hearts, 2, new Long(5, 0), new Long(12, 0)) : hearts.z(new Long(28, 0)) < 0 ? new Growth(hearts, 3, new Long(12, 0), new Long(28, 0)) : hearts.z(new Long(56, 0)) < 0 ? new Growth(hearts, 4, new Long(28, 0), new Long(56, 0)) : new Growth(hearts, 5, new Long(56, 0), new Long(56, 0));
  }
  var CareEffect_SAVE_instance;
  var CareEffect_REPLAY_instance;
  var CareEffect_REMOVE_instance;
  var CareEffect_IGNORE_instance;
  var CareEffect_entriesInitialized;
  function CareEffect_initEntries() {
    if (CareEffect_entriesInitialized)
      return Unit_instance;
    CareEffect_entriesInitialized = true;
    CareEffect_SAVE_instance = new CareEffect('SAVE', 0);
    CareEffect_REPLAY_instance = new CareEffect('REPLAY', 1);
    CareEffect_REMOVE_instance = new CareEffect('REMOVE', 2);
    CareEffect_IGNORE_instance = new CareEffect('IGNORE', 3);
  }
  function CareEffect(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function careDecision(checked, done) {
    return done && !checked ? CareEffect_SAVE_getInstance() : done ? CareEffect_REPLAY_getInstance() : checked ? CareEffect_REMOVE_getInstance() : CareEffect_IGNORE_getInstance();
  }
  function CareEffect_SAVE_getInstance() {
    CareEffect_initEntries();
    return CareEffect_SAVE_instance;
  }
  function CareEffect_REPLAY_getInstance() {
    CareEffect_initEntries();
    return CareEffect_REPLAY_instance;
  }
  function CareEffect_REMOVE_getInstance() {
    CareEffect_initEntries();
    return CareEffect_REMOVE_instance;
  }
  function CareEffect_IGNORE_getInstance() {
    CareEffect_initEntries();
    return CareEffect_IGNORE_instance;
  }
  function Paper() {
  }
  function oval(_this__u8e3s4, x, y, rx, ry) {
    var a = rx * 0.55228475;
    var b = ry * 0.55228475;
    _this__u8e3s4.f9();
    _this__u8e3s4.k9(x + rx, y);
    _this__u8e3s4.m9(x + rx, y + b, x + a, y + ry, x, y + ry);
    _this__u8e3s4.m9(x - a, y + ry, x - rx, y + b, x - rx, y);
    _this__u8e3s4.m9(x - rx, y - b, x - a, y - ry, x, y - ry);
    _this__u8e3s4.m9(x + a, y - ry, x + rx, y - b, x + rx, y);
    _this__u8e3s4.n9();
  }
  function dot(_this__u8e3s4, x, y, rx, ry, color, opacity) {
    opacity = opacity === VOID ? 1.0 : opacity;
    oval(_this__u8e3s4, x, y, rx, ry);
    _this__u8e3s4.l9(color, opacity);
  }
  function star(_this__u8e3s4, x, y, r, tint, a, turn) {
    a = a === VOID ? 1.0 : a;
    turn = turn === VOID ? 0.0 : turn;
    _this__u8e3s4.f9();
    _this__u8e3s4.k9((star$px(x, turn, r, 0) + star$px(x, turn, r, 9)) * 0.5, (star$py(y, turn, r, 0) + star$py(y, turn, r, 9)) * 0.5);
    var inductionVariable = 0;
    if (inductionVariable <= 9)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var v = (i % 2 | 0) === 0 ? 0.17 : 0.09;
        _this__u8e3s4.o9(star$px(x, turn, r, i) * (1 - v) + star$px(x, turn, r, i + 9 | 0) * v, star$py(y, turn, r, i) * (1 - v) + star$py(y, turn, r, i + 9 | 0) * v);
        _this__u8e3s4.g9(star$px(x, turn, r, i), star$py(y, turn, r, i), star$px(x, turn, r, i) * (1 - v) + star$px(x, turn, r, i + 1 | 0) * v, star$py(y, turn, r, i) * (1 - v) + star$py(y, turn, r, i + 1 | 0) * v);
      }
       while (inductionVariable <= 9);
    _this__u8e3s4.n9();
    _this__u8e3s4.l9(tint, a);
  }
  function heart(_this__u8e3s4, x, y, r, alpha) {
    // Inline function 'studio.roky.ddong.pet.layer' call
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(x, y);
    if (!(0.0 === 0.0)) {
      _this__u8e3s4.c9(0.0);
    }
    _this__u8e3s4.d9(r, r);
    _this__u8e3s4.f9();
    _this__u8e3s4.k9(0.0, 0.87);
    _this__u8e3s4.m9(-0.25, 0.69, -1.16, 0.1, -0.87, -0.51);
    _this__u8e3s4.m9(-0.7, -0.88, -0.23, -0.88, 0.0, -0.49);
    _this__u8e3s4.m9(0.25, -0.9, 0.8, -0.88, 0.91, -0.41);
    _this__u8e3s4.m9(1.05, 0.1, 0.51, 0.49, 0.0, 0.87);
    _this__u8e3s4.n9();
    _this__u8e3s4.l9(16742529, alpha);
    _this__u8e3s4.i9(12402501, 0.071, alpha * 0.89);
    dot(_this__u8e3s4, -0.51, -0.37, 0.16, 0.1, 16774123, alpha);
    _this__u8e3s4.e9();
    return Unit_instance;
  }
  function pillow(_this__u8e3s4) {
    // Inline function 'studio.roky.ddong.pet.layer' call
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(713.0, 856.0);
    if (!(0.0 === 0.0)) {
      _this__u8e3s4.c9(0.0);
    }
    dot(_this__u8e3s4, 8.0, 28.0, 406.0, 126.0, 7551016, 0.24);
    var inductionVariable = 0;
    if (inductionVariable <= 11)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = (i - 3 | 0) * 3.141592653589793 / 6;
        // Inline function 'kotlin.math.cos' call
        var px = 284 * Math.cos(a);
        // Inline function 'kotlin.math.sin' call
        var py = 77 * Math.sin(a);
        // Inline function 'studio.roky.ddong.pet.layer' call
        _this__u8e3s4.a9();
        _this__u8e3s4.b9(px, py);
        if (!(0.0 === 0.0)) {
          _this__u8e3s4.c9(0.0);
        }
        oval(_this__u8e3s4, 0.0, 5.0, 114.0, 53.0);
        _this__u8e3s4.j9(-10.0, -27.0, 105.0, 16772554, 15641457);
        _this__u8e3s4.i9(11426871, 4.5, 0.78);
        oval(_this__u8e3s4, 0.0, -4.0, 109.0, 46.0);
        _this__u8e3s4.j9(-17.0, -22.0, 99.0, 16774360, 16170121);
        _this__u8e3s4.ea(0.15);
        _this__u8e3s4.i9(16774874, 3.0, 0.8);
        _this__u8e3s4.e9();
      }
       while (inductionVariable <= 11);
    oval(_this__u8e3s4, 0.0, -17.0, 221.0, 73.0);
    _this__u8e3s4.j9(-27.0, -44.0, 184.0, 16770715, 16362820);
    _this__u8e3s4.h9(12939831, 5.0);
    _this__u8e3s4.ea(0.14);
    _this__u8e3s4.e9();
  }
  function star$px($x, $turn, $r, i) {
    // Inline function 'kotlin.math.sin' call
    var x = i * 3.141592653589793 / 5 + $turn;
    return $x + Math.sin(x) * $r * ((i % 2 | 0) === 0 ? 1.0 : 0.57);
  }
  function star$py($y, $turn, $r, i) {
    // Inline function 'kotlin.math.cos' call
    var x = i * 3.141592653589793 / 5 + $turn;
    return $y - Math.cos(x) * $r * ((i % 2 | 0) === 0 ? 1.0 : 0.57);
  }
  function get_namesKo() {
    _init_properties_Personality_kt__k6jrng();
    return namesKo;
  }
  var namesKo;
  function get_levels() {
    _init_properties_Personality_kt__k6jrng();
    return levels;
  }
  var levels;
  function get_levelTalk() {
    _init_properties_Personality_kt__k6jrng();
    return levelTalk;
  }
  var levelTalk;
  function get_quips() {
    _init_properties_Personality_kt__k6jrng();
    return quips;
  }
  var quips;
  function get_idleQuips() {
    _init_properties_Personality_kt__k6jrng();
    return idleQuips;
  }
  var idleQuips;
  function get_asides() {
    _init_properties_Personality_kt__k6jrng();
    return asides;
  }
  var asides;
  function Story(state, archive) {
    this.fa_1 = state;
    this.ga_1 = archive;
  }
  protoOf(Story).toString = function () {
    return 'Story(state=' + this.fa_1.toString() + ', archive=' + this.ga_1 + ')';
  };
  protoOf(Story).hashCode = function () {
    var result = this.fa_1.hashCode();
    result = imul(result, 31) + this.ga_1 | 0;
    return result;
  };
  protoOf(Story).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Story))
      return false;
    var tmp0_other_with_cast = other instanceof Story ? other : THROW_CCE();
    if (!this.fa_1.equals(tmp0_other_with_cast.fa_1))
      return false;
    if (!(this.ga_1 === tmp0_other_with_cast.ga_1))
      return false;
    return true;
  };
  function readStory(idleDays, total, water, walk, rest, fiber, allToday, glasses, archive) {
    _init_properties_Personality_kt__k6jrng();
    var state = story(idleDays);
    var mask = archive;
    var _iterator__ex2g4s = get_entries().e();
    while (_iterator__ex2g4s.f()) {
      var end = _iterator__ex2g4s.g();
      var days;
      switch (end.s_1) {
        case 1:
          days = water;
          break;
        case 2:
          days = walk;
          break;
        case 3:
          days = rest;
          break;
        case 4:
          days = fiber;
          break;
        default:
          days = new Long(0, 0);
          break;
      }
      mask = rememberEnding(mask, end, found(end, total, days, allToday, glasses, state));
    }
    return new Story(state, mask);
  }
  function Punchline(title, line, epilogue, how) {
    this.ha_1 = title;
    this.ia_1 = line;
    this.ja_1 = epilogue;
    this.ka_1 = how;
  }
  protoOf(Punchline).toString = function () {
    return 'Punchline(title=' + this.ha_1 + ', line=' + this.ia_1 + ', epilogue=' + this.ja_1 + ', how=' + this.ka_1 + ')';
  };
  protoOf(Punchline).hashCode = function () {
    var result = getStringHashCode(this.ha_1);
    result = imul(result, 31) + getStringHashCode(this.ia_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.ja_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.ka_1) | 0;
    return result;
  };
  protoOf(Punchline).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Punchline))
      return false;
    var tmp0_other_with_cast = other instanceof Punchline ? other : THROW_CCE();
    if (!(this.ha_1 === tmp0_other_with_cast.ha_1))
      return false;
    if (!(this.ia_1 === tmp0_other_with_cast.ia_1))
      return false;
    if (!(this.ja_1 === tmp0_other_with_cast.ja_1))
      return false;
    if (!(this.ka_1 === tmp0_other_with_cast.ka_1))
      return false;
    return true;
  };
  function endingKo(end) {
    _init_properties_Personality_kt__k6jrng();
    var tmp;
    switch (end.s_1) {
      case 0:
        tmp = new Punchline('\uB124 \uBA85\uC73C\uB85C \uC878\uC5C5', '\uC624\uB298 \uB124 \uAC00\uC9C0\uB098 \uD588\uB2E4\uACE0? \uC5C5\uBB34\uB97C \uBD84\uB2F4\uD574\uC57C\uACA0\uAD70.', '\uBA39\uACE0, \uB9C8\uC2DC\uACE0, \uAC77\uACE0, \uC26C\uB294 \uB098\uB85C \uBD84\uC5F4\uD588\uB2E4. \uC6D4\uAE09\uC740 \uC65C \uD55C \uBA85 \uCE58\uC9C0?', '\uD558\uB8E8\uC5D0 \uB124 \uAC00\uC9C0\uB97C \uBAA8\uB450 \uD655\uC778\uD558\uBA74 \uBC1C\uACAC\uD574\uC694.');
        break;
      case 1:
        tmp = new Punchline('\uC778\uAC04 \uC815\uC218\uAE30', '\uB17C\uBB38 \uC4F0\uB2E4 \uBAA9\uC774 \uB9D0\uB77C\uC11C \uC815\uC218\uAE30\uB791 \uD569\uCCB4\uD574 \uBC84\uB838\uC5B4.', '\uB0C9\uC218\uB294 \uC67C\uCABD, \uC628\uC218\uB294 \uC624\uB978\uCABD. \uBC15\uC0AC\uB2D8\uC740 \uC5B4\uB514 \uACC4\uC2DC\uB0D0\uACE0? \uAC00\uC6B4\uB370.', '\uBB3C\uC744 \uB9C8\uC2E0 \uB0A0\uC774 4\uC77C\uC774\uBA74 \uBC1C\uACAC\uD574\uC694.');
        break;
      case 2:
        tmp = new Punchline('\uC878\uC5C5\uC2DD \uBB34\uB2E8 \uD1B5\uACFC', '\uBD84\uBA85 \uB2E8\uC0C1\uC5D0 \uC624\uB974\uB824\uACE0 \uAC78\uC5C8\uB294\uB370\u2026', '\uC878\uC5C5\uC2DD\uC7A5\uC744 \uC9C0\uB098\uCCE4\uB2E4. \uD559\uC704\uC99D\uC740 \uB2E4\uC74C \uD734\uAC8C\uC18C\uB85C \uBCF4\uB0B4 \uC8FC\uC138\uC694.', '\uAC78\uC5C8\uB2E4\uACE0 \uD655\uC778\uD55C \uB0A0\uC774 4\uC77C\uC774\uBA74 \uBC1C\uACAC\uD574\uC694.');
        break;
      case 3:
        tmp = new Punchline('\uC758\uC790\uC640 \uD569\uC758 \uC774\uD63C', '\uC77C\uC5B4\uC130\uB2E4. \uB610 \uC77C\uC5B4\uC130\uB2E4. \uD55C \uBC88 \uB354 \uC77C\uC5B4\uC130\uB354\uB2C8\u2026', '\uD558\uCCB4\uAC00 \uC6A9\uC218\uCCA0\uC774 \uB410\uB2E4. \uC758\uC790\uC5D0\uAC8C \uC591\uC721\uAD8C \uB300\uC2E0 \uBC29\uC11D\uC744 \uC92C\uB2E4.', '\uC77C\uC5B4\uB098 \uC270 \uB0A0\uC774 4\uC77C\uC774\uBA74 \uBC1C\uACAC\uD574\uC694.');
        break;
      case 4:
        tmp = new Punchline('\uB2F9\uADFC\uB300\uD559\uAD50 \uCD1D\uC7A5', '\uCC44\uC18C\uB97C \uC5F0\uAD6C\uD558\uB2E4\uAC00 \uC5F0\uAD6C \uB300\uC0C1\uC774 \uB418\uC5B4 \uBC84\uB838\uB2E4.', '\uC624\uB298 \uD559\uC704 \uC218\uC5EC\uC2DD\uC740 \uBC2D\uC5D0\uC11C \uC5F4\uB9BD\uB2C8\uB2E4. \uD1A0\uB07C\uB294 \uCD9C\uC785 \uAE08\uC9C0\uC785\uB2C8\uB2E4.', '\uCC44\uC18C\uB098 \uACFC\uC77C\uC744 \uBA39\uC740 \uB0A0\uC774 4\uC77C\uC774\uBA74 \uBC1C\uACAC\uD574\uC694.');
        break;
      case 5:
        tmp = new Punchline('\uC548\uACBD\uC774 \uBCF8\uCCB4', '\uC548\uACBD\uC744 \uBC97\uC73C\uBA74 \uB0B4\uAC00 \uC548 \uBCF4\uC774\uB294 \uC904 \uC54C\uC558\uC9C0?', '\uC548\uACBD\uC774 \uB0A0 \uBC97\uC5C8\uB2E4. \uC9C0\uAE08 \uBCF4\uC2DC\uB294 \uCABD\uC774 \uC9C4\uC9DC \uBC15\uC0AC\uB2E4.', '\uD558\uD2B8\uB97C \uD558\uB098 \uC774\uC0C1 \uBAA8\uC740 \uB4A4 \uAC19\uC740 \uC811\uC18D \uC911 \uC548\uACBD\uC744 \uB2E4\uC12F \uBC88 \uD1A1 \uB20C\uB7EC\uC694.');
        break;
      case 6:
        tmp = new Punchline('\uB9C8\uCE68\uB0B4 \uCE58\uD575\uBC15\uC0AC', '\uC2EC\uC0AC\uC704\uC6D0 \uB2E4\uC12F \uBD84\uC774 \uBAA8\uB450 \uAE30\uB9BD\uD558\uC168\uC2B5\uB2C8\uB2E4.', '\uAC10\uB3D9\uD574\uC11C \uC77C\uC5B4\uB098\uC2E0 \uC904 \uC54C\uC558\uB294\uB370\u2026 \uD56D\uBB38 \uAC00\uB4DC \uC54C\uB9BC\uC774\uC5C8\uB300.', '\uD558\uD2B8 56\uAC1C\uB97C \uBAA8\uC73C\uBA74 \uCE58\uD575\uBC15\uC0AC \uCE6D\uD638\uB97C \uBC1B\uC544\uC694.');
        break;
      case 7:
        tmp = new Punchline('\uCE58\uD575 \uB300\uD3ED\uBC1C\uB85C \uC0AC\uB9DD', '\uC0AC\uC778\uC740 \uCE58\uD575. \uC544\uC26C\uC6B4 \uAC74 \uB17C\uBB38\uC774 \uC544\uC9C1 \uC2EC\uC0AC \uC911\u2026', '\uC800\uC2B9\uC0AC\uC790\uB3C4 \uC624\uB798 \uC549\uC544 \uC788\uAE38\uB798 \uC77C\uB2E8 \uC77C\uC73C\uCF1C \uC138\uC6E0\uC5B4.', '\uAC8C\uC784\uC5D0\uC11C \uB3CC\uBD04 \uC5C6\uC774 7\uC77C\uC774 \uC9C0\uB098\uBA74 \uC720\uB839\uC774 \uB3FC\uC694. \uC624\uB298 \uD55C \uC77C\uC744 \uD655\uC778\uD558\uBA74 \uC6D0\uB798 \uB808\uBCA8\uB85C \uB3CC\uC544\uC640\uC694.');
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  }
  function quip(move, turn) {
    _init_properties_Personality_kt__k6jrng();
    var tmp0_elvis_lhs = get_quips().p(move);
    var variants = tmp0_elvis_lhs == null ? get_idleQuips() : tmp0_elvis_lhs;
    // Inline function 'kotlin.mod' call
    var other = variants.h();
    var r = turn % other | 0;
    var tmp$ret$0 = r + (other & ((r ^ other) & (r | (-r | 0))) >> 31) | 0;
    return variants.k(tmp$ret$0);
  }
  function ghostQuip(turn) {
    _init_properties_Personality_kt__k6jrng();
    var tmp = listOf(['\uC0AC\uC778\uC740 \uCE58\uD575. \uB17C\uBB38\uC740 \uC544\uC9C1 \uC2EC\uC0AC \uC911\u2026', '\uC720\uB839\uC774 \uB418\uB2C8\uAE4C \uBC29\uC11D\uC774 \uB0A0 \uADF8\uB9AC\uC6CC\uD574.', '\uC131\uBD88 \uC804\uC5D0 \uD559\uC704\uBD80\uD130 \uC218\uB839\uD560\uAC8C.', '\uBCBD\uC744 \uD1B5\uACFC\uD588\uB294\uB370 \uAD50\uC218\uB2D8 \uBA54\uC77C\uC740 \uBABB \uD53C\uD588\uC5B4.']);
    // Inline function 'kotlin.mod' call
    var r = turn % 4 | 0;
    var tmp$ret$0 = r + (4 & ((r ^ 4) & (r | (-r | 0))) >> 31) | 0;
    return tmp.k(tmp$ret$0);
  }
  function sulkQuip(turn) {
    _init_properties_Personality_kt__k6jrng();
    var tmp = listOf(['\uC81C \uC5C9\uB369\uC774\uAC00 \uB3C5\uB9BD\uC744 \uC120\uC5B8\uD588\uC2B5\uB2C8\uB2E4.', '\uBC29\uC11D\uC774\uB791 \uC11C\uBA39\uD574\uC838\uC11C \uC874\uB313\uB9D0 \uC4F0\uB294 \uC911\uC774\uC57C.', '\uC9C0\uAE08 \uC758\uC790\uB791 \uBB35\uC5B8\uC218\uD589 \uC911\uC774\uC57C.']);
    // Inline function 'kotlin.mod' call
    var r = turn % 3 | 0;
    var tmp$ret$0 = r + (3 & ((r ^ 3) & (r | (-r | 0))) >> 31) | 0;
    return tmp.k(tmp$ret$0);
  }
  function roomQuip(move, turn, stage, shades, winter, water, walk, rest, fiber) {
    _init_properties_Personality_kt__k6jrng();
    var tmp;
    if (move.equals(Move_IDLE_getInstance())) {
      // Inline function 'kotlin.mod' call
      var r = turn % 3 | 0;
      tmp = (r + (3 & ((r ^ 3) & (r | (-r | 0))) >> 31) | 0) === 1;
    } else {
      tmp = false;
    }
    if (tmp) {
      var tmp_0 = get_asides().k(stage);
      // Inline function 'kotlin.mod' call
      var r_0 = (turn / 3 | 0) % 2 | 0;
      var tmp$ret$1 = r_0 + (2 & ((r_0 ^ 2) & (r_0 | (-r_0 | 0))) >> 31) | 0;
      return tmp_0.k(tmp$ret$1);
    }
    if (move.equals(Move_GLASSES_getInstance())) {
      if (turn === 3)
        return '\uC548\uACBD\uC774 \uBC29\uAE08 \uC778\uC0AC\uD300\uC5D0 \uC804\uD654\uD588\uC5B4.';
      if (turn === 4)
        return '\uC548\uACBD\uC774 \uC0AC\uC9C1\uC11C\uB97C \uB0C8\uC5B4. \uC0AC\uC720\uB294 \uC7A6\uC740 \uD130\uCE58.';
      var tmp_1;
      if (shades) {
        // Inline function 'kotlin.mod' call
        var r_1 = turn % 2 | 0;
        tmp_1 = (r_1 + (2 & ((r_1 ^ 2) & (r_1 | (-r_1 | 0))) >> 31) | 0) === 0;
      } else {
        tmp_1 = false;
      }
      if (tmp_1)
        return '\uC9C0\uAE08 \uBC24\uC774\uC57C? \uC544, \uC120\uAE00\uB77C\uC2A4.';
    }
    var tmp_2;
    if (move.equals(Move_PAT_getInstance()) && winter) {
      // Inline function 'kotlin.mod' call
      var r_2 = turn % 2 | 0;
      tmp_2 = (r_2 + (2 & ((r_2 ^ 2) & (r_2 | (-r_2 | 0))) >> 31) | 0) === 0;
    } else {
      tmp_2 = false;
    }
    if (tmp_2)
      return '\uBAA8\uC790\uC5D0 \uC190 \uB123\uC9C0 \uB9C8. \uB8E8\uB3CC\uD504 \uC790\uACE0 \uC788\uC5B4.';
    var tmp_3;
    if (move.equals(Move_PAT_getInstance()) && stage === 5 && !winter) {
      // Inline function 'kotlin.mod' call
      var r_3 = turn % 2 | 0;
      tmp_3 = (r_3 + (2 & ((r_3 ^ 2) & (r_3 | (-r_3 | 0))) >> 31) | 0) === 0;
    } else {
      tmp_3 = false;
    }
    if (tmp_3)
      return '\uBC15\uC0AC\uBAA8 \uB20C\uB7EC\uC11C \uC11D\uC0AC\uB85C \uC555\uCD95\uB420 \uBED4\uD588\uC5B4!';
    if (move.equals(Move_GIFT_getInstance()) && winter)
      return '\uC0B0\uD0C0\uAC00 \uBC15\uC0AC \uD559\uC704\uB3C4 \uBC30\uB2EC\uD574 \uC8FC\uB098?';
    if (move.equals(Move_GIFT_getInstance()) && shades)
      return '\uBC29\uAE08 \uAC70\uC6B8\uC774 \uB098\uD55C\uD14C \uC0AC\uC778\uD574 \uB2EC\uB798.';
    // Inline function 'kotlin.mod' call
    var r_4 = turn % 2 | 0;
    if ((r_4 + (2 & ((r_4 ^ 2) & (r_4 | (-r_4 | 0))) >> 31) | 0) === 0) {
      switch (move.s_1) {
        case 16:
          if (fiber)
            return '\uB2F9\uADFC\uC774 \uBC29\uAE08 \uBC30 \uC548\uC5D0\uC11C \uC218\uC601\uC744 \uC2DC\uC791\uD588\uC5B4.';
          break;
        case 17:
          if (water)
            return '\uBC29\uAE08 \uB9C8\uC2E0 \uBB3C\uB3C4 \uB530\uB77C \uAC77\uB124. \uCD9C\uB801, \uCD9C\uB801!';
          break;
        case 19:
          if (walk)
            return '\uB2E4\uB9AC\uB294 \uC77C\uC5B4\uB0AC\uB294\uB370 \uC591\uB9D0\uC740 \uC544\uC9C1 \uD68C\uC758 \uC911\uC774\uC57C.';
          break;
        case 20:
          if (water && walk && rest)
            return '\uC544\uC0AD! \uC624\uB298 \uC77C\uACFC \uB05D. \uB2F9\uADFC\uC774 \uD1F4\uADFC \uB3C4\uC7A5\uC744 \uCC0D\uC5C8\uC5B4.';
          break;
        case 13:
          if (fiber)
            return '\uC9DD! \uBC29\uAE08 \uC190\uBC14\uB2E5\uC5D0\uC11C \uB2F9\uADFC \uB0C4\uC0C8 \uB0AC\uC9C0?';
          break;
        case 14:
          if (water)
            return '\uD3F4\uC9DD! \uBC43\uC18D\uC5D0\uC11C \uD30C\uB3C4 \uC8FC\uC758\uBCF4 \uBC1C\uB839!';
          break;
        default:
          break;
      }
    }
    return quip(move, turn);
  }
  var properties_initialized_Personality_kt_c60rha;
  function _init_properties_Personality_kt__k6jrng() {
    if (!properties_initialized_Personality_kt_c60rha) {
      properties_initialized_Personality_kt_c60rha = true;
      namesKo = listOf(['\uBE64\uCBB8\uC528', '\uBF40\uC1A1 \uD559\uB3C4', '\uCF8C\uBCC0 \uD0D0\uC815', '\uC5C9\uB369\uC774 \uC5F0\uAD6C\uC6D0', '\uCE58\uD575\uC11D\uC0AC', '\uCE58\uD575\uBC15\uC0AC']);
      levels = listOf([0, 1, 5, 12, 28, 56]);
      levelTalk = listOf(['\uC548\uB155! \uC5F0\uAD6C\uBE44\uAC00 \uBD80\uC871\uD574\uC11C \uC637\uC740 \uC774\uAC8C \uB2E4\uC57C.', '\uB4DC\uB514\uC5B4 \uBC14\uC9C0 \uC7A5\uB9CC! \uD559\uBB38\uBCF4\uB2E4 \uC758\uBCF5\uC774 \uBA3C\uC800\uC600\uC5B4.', '\uB2E8\uC11C\uAC00 \uBCF4\uC778\uB2E4\u2026 \uC774 \uBC29 \uC5B4\uB518\uAC00\uC5D0 \uB0B4 \uC591\uB9D0\uC774 \uC788\uC5B4.', '\uAC00\uC6B4 \uC785\uC5C8\uB2E4! \uC8FC\uBA38\uB2C8\uC5D4 \uC5B4\uC81C \uBA39\uB2E4 \uB0A8\uAE34 \uB2F9\uADFC\uC774 \uC788\uC5B4.', '\uC11D\uC0AC \uB17C\uBB38 \uC81C\uBAA9\uC740 \u2018\uC758\uC790\uC640 \uB098, \uC801\uB2F9\uD55C \uAC70\uB9AC\u2019\uC57C.', '\uCE58\uD575\uBC15\uC0AC \uD559\uC704 \uC218\uC5EC! \uC9C0\uB3C4\uAD50\uC218\uB2D8\uC740 \uBC29\uC11D\uC774\uC168\uC5B4.']);
      quips = mapOf([to(Move_ARRIVE_getInstance(), listOf(['\uC654\uC5B4? \uB0B4 \uC548\uACBD\uB3C4 \uB110 \uAE30\uB2E4\uB838\uC5B4.', '\uC5B4\uC11C \uC640. \uBC29\uC11D\uC740 \uBBF8\uB9AC \uB370\uC6CC \uB480\uC5B4.', '\uC7AC\uD68C \uAE30\uB150\uC73C\uB85C \uB208\uC744 \uB450 \uBC88 \uAE5C\uBE61\uC77C \uBED4\uD588\uC5B4.'])), to(Move_LOOK_getInstance(), listOf(['\uC800\uAE30\u2026 \uBC29\uAE08 \uBA3C\uC9C0\uAC00 \uAC78\uC5B4\uAC14\uC5B4.', '\uAC70\uAE30 \uB0B4 \uC5F0\uAD6C\uBE44 \uB5A8\uC5B4\uC838 \uC788\uB098?', '\uC2DC\uC120 \uCD94\uC801 \uC911. \uBC94\uC778\uC740 \uB0B4 \uB208\uB3D9\uC790!'])), to(Move_PAT_getInstance(), listOf(['\uBA38\uB9AC \uB9CC\uC9C0\uBA74 \uC544\uC774\uB514\uC5B4\uAC00 \uC0C8\uB294\uB370!', '\uD55C \uBC88 \uB354! \uB17C\uBB38 \uD55C \uC904 \uB098\uC62C \uAC83 \uAC19\uC544.', '\uAC00\uB974\uB9C8\uB294 \uC5F0\uAD6C \uAE30\uBC00\uC774\uC57C.'])), to(Move_PET_getInstance(), listOf(['\uC74C\u2026 \uC774\uB300\uB85C \uC885\uC2E0 \uAD50\uC218 \uD560\uB798.', '\uC774\uAC70\uB2E4. \uB0B4 \uC804\uACF5\uC740 \uC4F0\uB2E4\uB4EC \uC5F0\uAD6C\uC57C.', '\uB17C\uBB38\uC740 \uB0B4\uC77C \uC4F8\uAE4C? \uC9C0\uAE08 \uC544\uC8FC \uC88B\uC544.'])), to(Move_CHEEK_getInstance(), listOf(['\uC557, \uBCFC\uC740 \uCD08\uC778\uC885\uC774 \uC544\uB2C8\uC57C!', '\uB204\uB974\uBA74 \uCC21\uAE0B. \uC2E0\uAE30\uC220\uC774\uC57C.', '\uBC29\uAE08 \uBCFC\uC5D0 \uC9C0\uBB38 \uB0A8\uACBC\uC9C0? \uC99D\uAC70 \uD655\uBCF4.'])), to(Move_TICKLE_getInstance(), listOf(['\uC544\uD558\uD558! \uC7A0\uAE50, \uD559\uC704 \uB5A8\uC5B4\uC838!', '\uC6C3\uC74C\uC774 \uC0C8\uACE0 \uC788\uC5B4. \uB9C8\uAC1C \uC880!', '\uAC04\uC9C0\uB7FC \uC5F0\uAD6C\uB294 \uC5EC\uAE30\uC11C \uC911\uB2E8! \uD558\uD558!'])), to(Move_GLASSES_getInstance(), listOf(['\uC548\uACBD\uC740 \uB0B4 \uC81C2\uC758 \uB1CC\uC57C.', '\uC557, \uC138\uC0C1\uC774 \uD55C \uCE78 \uC606\uC73C\uB85C \uAC14\uC5B4.', '\uC9C0\uAE08 \uC548\uACBD\uC774 \uB098\uB97C \uC4F0\uACE0 \uC788\uC5B4.'])), to(Move_HIGH_FIVE_getInstance(), listOf(['\uC9DD! \uACF5\uB3D9 \uC5F0\uAD6C \uACC4\uC57D \uC131\uB9BD.', '\uD558\uC774\uD30C\uC774\uBE0C! \uB3C4\uC7A5\uB3C4 \uCC0D\uC5B4 \uC904\uAE4C?', '\uC190\uBC14\uB2E5 \uB17C\uBB38, \uBC29\uAE08 \uD1B5\uACFC!'])), to(Move_JUMP_getInstance(), listOf(['\uD3F4\uC9DD! \uC911\uB825 \uB17C\uBB38\uC740 \uBC18\uB824\uB410\uC5B4.', '\uCC9C\uC7A5\uC5D0 \uBA38\uB9AC \uBC15\uC744 \uBED4\uD588\uB124!', '\uBB34\uC911\uB825\uC740 \uB531 \uBC18 \uCD08\uB9CC.'])), to(Move_KICK_getInstance(), listOf(['\uBC1C\uB05D\uB3C4 \uCD9C\uADFC \uB3C4\uC7A5 \uAFB9!', '\uC67C\uBC1C\uC544, \uC624\uB978\uBC1C \uBD24\uB2C8?', '\uC624\uB298 \uC591\uB9D0\uC740 \uC7AC\uD0DD\uADFC\uBB34\uC57C.'])), to(Move_SIP_getInstance(), listOf(['\uB098\uB3C4 \uAF34\uAE4D! \uCEF5 \uC548\uC5D0 \uC788\uB358 \uAD6C\uB984 \uB9DB\uC774\uC57C.', '\uAC19\uC774 \uB9C8\uC168\uC5B4. \uB0B4 \uCEF5\uC740 \uBC8C\uC368 \uD1F4\uADFC\uD588\uC5B4.', '\uD55C \uBAA8\uAE08 \uAFC0\uAEBD! \uB0B4 \uBC30\uC5D0\uC11C \uD30C\uB3C4 \uC18C\uB9AC \uB098.'])), to(Move_WALK_getInstance(), listOf(['\uC67C\uBC1C, \uC624\uB978\uBC1C. \uC5F0\uAD6C\uC2E4 \uD55C \uBC14\uD034 \uC644\uC8FC!', '\uB098\uB3C4 \uAC78\uC5C8\uC5B4. \uC9C0\uAD6C\uAC00 \uC0B4\uC9DD \uB4A4\uB85C \uAC14\uC5B4.', '\uAC19\uC774 \uAC77\uC790! \uBAA9\uC801\uC9C0\uB294 \uC800\uCABD \uBC29\uC11D\uC774\uC57C.'])), to(Move_RISE_getInstance(), listOf(['\uB098\uB3C4 \uC77C\uC5B4\uB0AC\uC5B4. \uC758\uC790\uB791 \uC7A0\uC2DC \uBCC4\uAC70 \uC911!', '\uAE30\uC9C0\uAC1C \uCB48\uC6B1! \uD0A4\uAC00 2.01\uB4F1\uC2E0 \uB410\uC5B4.', '\uBC29\uC11D\uC544, \uB108\uB3C4 \uC7A0\uAE50 \uD734\uAC00 \uB2E4\uB140\uC640.'])), to(Move_EAT_getInstance(), listOf(['\uC544\uC0AD! \uB0B4 \uC774\uBE68\uC774 \uBC15\uC218 \uCCE4\uC5B4.', '\uB098\uB3C4 \uD55C \uC785! \uB2F9\uADFC\uC774\uB791 \uACF5\uB3D9 \uC5F0\uAD6C \uC911.', '\uC544\uC0AD\uC544\uC0AD. \uD1A0\uB07C\uD55C\uD150 \uBE44\uBC00\uC774\uC57C.'])), to(Move_YAWN_getInstance(), listOf(['\uD558\uC544\uC554\u2026 \uB0B4 \uC785\uC5D0 \uBE14\uB799\uD640 \uC0DD\uACBC\uC5B4.', '\uC878\uC74C\uC774 \uB17C\uBB38\uBCF4\uB2E4 \uBA3C\uC800 \uC654\uB124.'])), to(Move_NAP_getInstance(), listOf(['\uCFE8\u2026 \uAFC8\uC18D\uC5D0\uC11C \uD559\uD68C \uCC38\uC11D \uC911\u2026', '\uC7A0\uAE50 \uB208\uAEBC\uD480 \uC548\uCABD\uC744 \uAD00\uCC30\uD560\uAC8C\u2026'])), to(Move_WAKE_getInstance(), listOf(['\uD5C9! \uAFC8\uC5D0\uC11C \uB17C\uBB38 \uB2E4 \uC37C\uB294\uB370!', '\uCD9C\uC11D! \uB098 \uC544\uAE4C\uBD80\uD130 \uAE68\uC5B4 \uC788\uC5C8\uC5B4.'])), to(Move_WAVE_getInstance(), listOf(['\uC5EC\uAE30\uC57C! \uC774\uCABD\uC774 \uB354 \uC798\uC0DD\uACBC\uC5B4.', '\uC190 \uD754\uB4E4\uBA74 \uC5F0\uAD6C\uC6D0 \uD55C \uBA85 \uB354 \uC624\uB098?'])), to(Move_STRETCH_getInstance(), listOf(['\uCB48\uC6B1! \uC591\uD314\uC5D0 \uC640\uC774\uD30C\uC774 \uC7A1\uD78C\uB2E4.', '\uAE30\uC9C0\uAC1C \uCF24 \uB54C\uB9CC \uC0B4\uC9DD \uC7A5\uC2E0\uC774\uC57C.'])), to(Move_GIFT_getInstance(), listOf(['\uB098 \uC5B4\uB54C? \uAC70\uC6B8\uB3C4 \uB180\uB790\uB300.', '\uC778\uD14C\uB9AC\uC5B4 \uB17C\uBB38, \uC624\uB298\uBD80\uD130 \uC2DC\uC791\uC774\uC57C.']))]);
      idleQuips = listOf(['\uBCFC\uC744 \uD1A1! \uB0B4 \uC719\uD06C \uC2E4\uB825 \uC880 \uBCFC\uB798?', '\uBA38\uB9AC\uB97C \uC88C\uC6B0\uB85C \uC4F1\uC4F1. \uC0DD\uAC01\uC774 \uC815\uB9AC\uB3FC.', '\uC548\uACBD\uC740 \uC0B4\uC9DD\uB9CC\u2026 \uAC70\uAE30\uC5D0 \uB0B4\uAC00 \uB4E4\uC5B4 \uC788\uAC70\uB4E0.', '\uD558\uC774\uD30C\uC774\uBE0C \uD560 \uC0AC\uB78C? \uC190 \uB0B4\uBC00\uACE0 \uAE30\uB2E4\uB9AC\uB294 \uC911!', '\uBCFC\uC744 \uC138 \uBC88 \uB204\uB974\uBA74 \uC6C3\uC74C\uC774 \uC0C8\uC5B4 \uB098\uC640.', '\uBC29\uAE08 \uCC45\uC744 \uD55C \uAD8C \uBD24\uC5B4. \uD45C\uC9C0\uB9CC.']);
      asides = listOf([listOf(['\uB0B4 \uC815\uC7A5 \uC138\uD0C1 \uC911\uC774\uC57C. \uC138\uD0C1\uAE30\uAC00 \uC544\uC9C1 \uD0DC\uC5B4\uB098\uC9C0 \uC54A\uC558\uC9C0\uB9CC.', '\uBE64\uCBB8\uC5D0 \uBCC4\uC774 \uBA87 \uAC1C\uB0D0\uACE0? \uB0B4 \uC5F0\uAD6C \uC2E4\uC801\uBCF4\uB2E4 \uB9CE\uC544.']), listOf(['\uAC00\uBC29\uC774 \uBB34\uAC70\uC6CC. \uC624\uB298 \uBC30\uC6B4 \uAC8C \uBB3C \uD55C \uCEF5\uC774\uAC70\uB4E0.', '\uD559\uC0DD\uC99D \uC0AC\uC9C4 \uCC0D\uB294\uB370 \uC548\uACBD\uB9CC \uCD9C\uC11D\uD588\uC5B4.']), listOf(['\uC0AC\uAC74 \uBC1C\uC0DD! \uC591\uB9D0 \uD55C \uC9DD\uC774 \uB610 \uB2E8\uB3C5 \uD589\uB3D9 \uC911\uC774\uC57C.', '\uBC94\uC778\uC740 \uC774 \uBC29 \uC548\uC5D0 \uC788\uC5B4. \uB098\uBC16\uC5D0 \uC5C6\uB124?']), listOf(['\uAC00\uC6B4\uC5D0\uC11C \uB2F9\uADFC\uC774 \uB098\uC654\uC5B4. \uC5B4\uCA50\uC9C0 \uC8FC\uBA38\uB2C8\uAC00 \uC544\uC0AD\uD558\uB354\uB77C.', '\uC624\uB298\uC740 \uBC29\uC11D\uC758 \uBB34\uAC8C\uB97C \uC7AC \uBD24\uC5B4. \uB0B4\uAC00 \uB0B4\uB824\uC624\uB2C8\uAE4C \uD655 \uC904\uB354\uB77C.']), listOf(['\uC11D\uC0AC \uB17C\uBB38 \uBC18\uB824\uB410\uC5B4. \uCC38\uACE0 \uBB38\uD5CC\uC5D0 \uBC29\uC11D\uB9CC \uC5F4\uB450 \uBC88 \uC37C\uB300.', '\uC9C0\uB3C4\uAD50\uC218\uB2D8\uC774 \uC5C9\uB369\uC774\uB97C \uBD99\uC774\uB77C\uAE38\uB798 \uBC29\uC11D\uC5D0 \uD480 \uBC1C\uB790\uC5B4.']), listOf(['\uC624\uB298 \uAC15\uC758\uB294 \uD734\uAC15. \uAD50\uC218\uC778 \uB0B4\uAC00 \uAC15\uC758\uC2E4\uC744 \uBABB \uCC3E\uC558\uC5B4.', '\uBC15\uC0AC\uBAA8 \uC220\uC774 \uC790\uAFB8 \uB208\uC744 \uCC14\uB7EC. \uD559\uBB38\uC758 \uAE4A\uC774\uAC00 \uB290\uAEF4\uC838.'])]);
    }
  }
  var Place_OTHER_instance;
  var Place_HOME_instance;
  var Place_GUARD_instance;
  var Place_entriesInitialized;
  function Place_initEntries() {
    if (Place_entriesInitialized)
      return Unit_instance;
    Place_entriesInitialized = true;
    Place_OTHER_instance = new Place('OTHER', 0);
    Place_HOME_instance = new Place('HOME', 1);
    Place_GUARD_instance = new Place('GUARD', 2);
  }
  function Place(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var Request_TOUCH_instance;
  var Request_OPEN_instance;
  var Request_REST_instance;
  var Request_RETURN_instance;
  var Request_entriesInitialized;
  function Request_initEntries() {
    if (Request_entriesInitialized)
      return Unit_instance;
    Request_entriesInitialized = true;
    Request_TOUCH_instance = new Request('TOUCH', 0);
    Request_OPEN_instance = new Request('OPEN', 1);
    Request_REST_instance = new Request('REST', 2);
    Request_RETURN_instance = new Request('RETURN', 3);
  }
  function Request(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var Effect_IGNORE_instance;
  var Effect_EXPRESS_instance;
  var Effect_OPEN_GUARD_instance;
  var Effect_CHECK_REST_instance;
  var Effect_entriesInitialized;
  function Effect_initEntries() {
    if (Effect_entriesInitialized)
      return Unit_instance;
    Effect_entriesInitialized = true;
    Effect_IGNORE_instance = new Effect('IGNORE', 0);
    Effect_EXPRESS_instance = new Effect('EXPRESS', 1);
    Effect_OPEN_GUARD_instance = new Effect('OPEN_GUARD', 2);
    Effect_CHECK_REST_instance = new Effect('CHECK_REST', 3);
  }
  function Effect(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function playRule(place, request, timer, busy, rested) {
    return timer || busy ? Effect_IGNORE_getInstance() : place.equals(Place_HOME_getInstance()) && request.equals(Request_TOUCH_getInstance()) ? Effect_EXPRESS_getInstance() : place.equals(Place_GUARD_getInstance()) && request.equals(Request_OPEN_getInstance()) ? Effect_OPEN_GUARD_getInstance() : place.equals(Place_GUARD_getInstance()) && request.equals(Request_REST_getInstance()) && !rested ? Effect_CHECK_REST_getInstance() : Effect_IGNORE_getInstance();
  }
  var Contact_FREE_instance;
  var Contact_HELD_instance;
  var Contact_PETTING_instance;
  var Contact_entriesInitialized;
  function Contact_initEntries() {
    if (Contact_entriesInitialized)
      return Unit_instance;
    Contact_entriesInitialized = true;
    Contact_FREE_instance = new Contact('FREE', 0);
    Contact_HELD_instance = new Contact('HELD', 1);
    Contact_PETTING_instance = new Contact('PETTING', 2);
  }
  function Contact(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var Finger_DOWN_instance;
  var Finger_STROKE_instance;
  var Finger_UP_instance;
  var Finger_CANCEL_instance;
  var Finger_entriesInitialized;
  function Finger_initEntries() {
    if (Finger_entriesInitialized)
      return Unit_instance;
    Finger_entriesInitialized = true;
    Finger_DOWN_instance = new Finger('DOWN', 0);
    Finger_STROKE_instance = new Finger('STROKE', 1);
    Finger_UP_instance = new Finger('UP', 2);
    Finger_CANCEL_instance = new Finger('CANCEL', 3);
  }
  function Finger(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function fingerRule(contact, finger) {
    var tmp;
    switch (finger.s_1) {
      case 0:
        tmp = Contact_HELD_getInstance();
        break;
      case 1:
        tmp = contact.equals(Contact_FREE_getInstance()) ? Contact_FREE_getInstance() : Contact_PETTING_getInstance();
        break;
      case 2:
      case 3:
        tmp = Contact_FREE_getInstance();
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  }
  function Place_HOME_getInstance() {
    Place_initEntries();
    return Place_HOME_instance;
  }
  function Place_GUARD_getInstance() {
    Place_initEntries();
    return Place_GUARD_instance;
  }
  function Request_TOUCH_getInstance() {
    Request_initEntries();
    return Request_TOUCH_instance;
  }
  function Request_OPEN_getInstance() {
    Request_initEntries();
    return Request_OPEN_instance;
  }
  function Request_REST_getInstance() {
    Request_initEntries();
    return Request_REST_instance;
  }
  function Effect_IGNORE_getInstance() {
    Effect_initEntries();
    return Effect_IGNORE_instance;
  }
  function Effect_EXPRESS_getInstance() {
    Effect_initEntries();
    return Effect_EXPRESS_instance;
  }
  function Effect_OPEN_GUARD_getInstance() {
    Effect_initEntries();
    return Effect_OPEN_GUARD_instance;
  }
  function Effect_CHECK_REST_getInstance() {
    Effect_initEntries();
    return Effect_CHECK_REST_instance;
  }
  function Contact_FREE_getInstance() {
    Contact_initEntries();
    return Contact_FREE_instance;
  }
  function Contact_HELD_getInstance() {
    Contact_initEntries();
    return Contact_HELD_instance;
  }
  function Contact_PETTING_getInstance() {
    Contact_initEntries();
    return Contact_PETTING_instance;
  }
  function Finger_DOWN_getInstance() {
    Finger_initEntries();
    return Finger_DOWN_instance;
  }
  function Finger_STROKE_getInstance() {
    Finger_initEntries();
    return Finger_STROKE_instance;
  }
  function Finger_UP_getInstance() {
    Finger_initEntries();
    return Finger_UP_instance;
  }
  function Finger_CANCEL_getInstance() {
    Finger_initEntries();
    return Finger_CANCEL_instance;
  }
  function canReplay(archive, index, size) {
    return (size === 8 || size === 12) && (0 <= archive ? archive < 1 << size : false) && (0 <= index ? index < size : false) && !((archive & 1 << index) === 0);
  }
  function nextReplay(archive, index, size) {
    if (!canReplay(archive, index, size))
      return -1;
    var inductionVariable = 1;
    if (inductionVariable < size)
      do {
        var distance = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var candidate = (index + distance | 0) % size | 0;
        if (canReplay(archive, candidate, size))
          return candidate;
      }
       while (inductionVariable < size);
    return -1;
  }
  function get_cellsA() {
    _init_properties_ScholarHead_kt__iuznlg();
    return cellsA;
  }
  var cellsA;
  function get_cellsB() {
    _init_properties_ScholarHead_kt__iuznlg();
    return cellsB;
  }
  var cellsB;
  function M(_this__u8e3s4, x, y) {
    _init_properties_ScholarHead_kt__iuznlg();
    return _this__u8e3s4.k9(x, y);
  }
  function L(_this__u8e3s4, x, y) {
    _init_properties_ScholarHead_kt__iuznlg();
    return _this__u8e3s4.o9(x, y);
  }
  function Q(_this__u8e3s4, x, y, u, v) {
    _init_properties_ScholarHead_kt__iuznlg();
    return _this__u8e3s4.g9(x, y, u, v);
  }
  function C(_this__u8e3s4, x, y, u, v, f, g) {
    _init_properties_ScholarHead_kt__iuznlg();
    return _this__u8e3s4.m9(x, y, u, v, f, g);
  }
  function paintShape(_this__u8e3s4, tint, edge, weight) {
    edge = edge === VOID ? 5647649 : edge;
    weight = weight === VOID ? 7.0 : weight;
    _init_properties_ScholarHead_kt__iuznlg();
    _this__u8e3s4.n9();
    _this__u8e3s4.p9(tint);
    _this__u8e3s4.h9(edge, weight);
  }
  function paintShade(_this__u8e3s4, x, y, r, tint, shadow, edge, w) {
    edge = edge === VOID ? 5647649 : edge;
    w = w === VOID ? 7.0 : w;
    _init_properties_ScholarHead_kt__iuznlg();
    _this__u8e3s4.n9();
    _this__u8e3s4.j9(x, y, r, tint, shadow);
    _this__u8e3s4.ea(0.1);
    _this__u8e3s4.h9(edge, w);
  }
  function scholarHead(_this__u8e3s4, p, faceB, shades, hats, winter) {
    hats = hats === VOID ? true : hats;
    winter = winter === VOID ? false : winter;
    _init_properties_ScholarHead_kt__iuznlg();
    var relaxed = p.a7_1.equals(Move_PET_getInstance()) || p.a7_1.equals(Move_PAT_getInstance()) || p.a7_1.equals(Move_RISE_getInstance());
    var surprised = p.p6_1 > 0.27 && !p.a7_1.equals(Move_CHEEK_getInstance());
    var laugh = p.q6_1 > 0.45 && !relaxed && !p.a7_1.equals(Move_HIGH_FIVE_getInstance());
    var frame = surprised ? 3 : laugh ? 2 : p.n6_1 >= 0.6 ? 1 : 0;
    var cell = faceB ? get_cellsB() : get_cellsA();
    var tmp = p.h6_1 * 0.31 + p.k6_1 * 0.055;
    // Inline function 'kotlin.math.sin' call
    var x = p.d7_1 * 1.25;
    var roll = tmp + Math.sin(x) * 0.009;
    var y0 = -88.0 + 6 * p.m6_1 + 12 * p.x6_1;
    // Inline function 'studio.roky.ddong.pet.layer' call
    var x_0 = 12 * p.l6_1;
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(x_0, y0);
    if (!(roll === 0.0)) {
      _this__u8e3s4.c9(roll);
    }
    _this__u8e3s4.d9(0.594 * p.b6_1 / p.i6_1, 0.594 * p.b6_1 / p.j6_1);
    scholarHead$_anonymous_$stamp_y99yha(cell, _this__u8e3s4, faceB, frame);
    var eyeY = faceB ? -261.0 : -268.0;
    // Inline function 'studio.roky.ddong.pet.sides' call
    var s = -1.0;
    var wink = p.o6_1 > 0.44 && p.t6_1 === s;
    if (wink || (frame === 3 && p.n6_1 > 0.7)) {
      oval(_this__u8e3s4, s * (faceB ? 77 : 73), eyeY, 53.0, 32.0);
      _this__u8e3s4.a9();
      _this__u8e3s4.ca();
      scholarHead$_anonymous_$stamp_y99yha(cell, _this__u8e3s4, faceB, 1);
      _this__u8e3s4.e9();
    } else {
      var tmp_0;
      if (frame === 0) {
        // Inline function 'kotlin.math.abs' call
        var x_1 = p.l6_1;
        var tmp_1 = Math.abs(x_1);
        // Inline function 'kotlin.math.abs' call
        var x_2 = p.m6_1;
        tmp_0 = tmp_1 + Math.abs(x_2) > 0.25;
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        oval(_this__u8e3s4, s * (faceB ? 77 : 73), eyeY - 3, 52.0, 24.0);
        _this__u8e3s4.a9();
        _this__u8e3s4.ca();
        scholarHead$_anonymous_$stamp_y99yha(cell, _this__u8e3s4, faceB, 0, p.l6_1 * 3.8, p.m6_1 * 2.1);
        _this__u8e3s4.e9();
      }
    }
    if (p.r6_1 > 0.01) {
      var amt = p.t6_1 === s ? p.r6_1 + 0.5 * p.s6_1 : p.r6_1;
      var cx = s * 133;
      var inductionVariable = 0;
      if (inductionVariable <= 4)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          dot(_this__u8e3s4, cx, -161.0, 49.0 - imul(i, 6), 26.0 - imul(i, 3), 16147811, 0.071 * amt);
        }
         while (inductionVariable <= 4);
      var inductionVariable_0 = -1;
      if (inductionVariable_0 <= 1)
        do {
          var i_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          _this__u8e3s4.f9();
          _this__u8e3s4.k9(cx + imul(i_0, 15) - 4, -155.0);
          _this__u8e3s4.o9(cx + imul(i_0, 15) + 4, -166.0);
          _this__u8e3s4.i9(13394263, 5.3, 0.67 * amt);
        }
         while (inductionVariable_0 <= 1);
    }
    var wink_0 = p.o6_1 > 0.44 && p.t6_1 === 1.0;
    if (wink_0 || (frame === 3 && p.n6_1 > 0.7)) {
      oval(_this__u8e3s4, 1.0 * (faceB ? 77 : 73), eyeY, 53.0, 32.0);
      _this__u8e3s4.a9();
      _this__u8e3s4.ca();
      scholarHead$_anonymous_$stamp_y99yha(cell, _this__u8e3s4, faceB, 1);
      _this__u8e3s4.e9();
    } else {
      var tmp_2;
      if (frame === 0) {
        // Inline function 'kotlin.math.abs' call
        var x_3 = p.l6_1;
        var tmp_3 = Math.abs(x_3);
        // Inline function 'kotlin.math.abs' call
        var x_4 = p.m6_1;
        tmp_2 = tmp_3 + Math.abs(x_4) > 0.25;
      } else {
        tmp_2 = false;
      }
      if (tmp_2) {
        oval(_this__u8e3s4, 1.0 * (faceB ? 77 : 73), eyeY - 3, 52.0, 24.0);
        _this__u8e3s4.a9();
        _this__u8e3s4.ca();
        scholarHead$_anonymous_$stamp_y99yha(cell, _this__u8e3s4, faceB, 0, p.l6_1 * 3.8, p.m6_1 * 2.1);
        _this__u8e3s4.e9();
      }
    }
    if (p.r6_1 > 0.01) {
      var amt_0 = p.t6_1 === 1.0 ? p.r6_1 + 0.5 * p.s6_1 : p.r6_1;
      var cx_0 = 1.0 * 133;
      var inductionVariable_1 = 0;
      if (inductionVariable_1 <= 4)
        do {
          var i_1 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          dot(_this__u8e3s4, cx_0, -161.0, 49.0 - imul(i_1, 6), 26.0 - imul(i_1, 3), 16147811, 0.071 * amt_0);
        }
         while (inductionVariable_1 <= 4);
      var inductionVariable_2 = -1;
      if (inductionVariable_2 <= 1)
        do {
          var i_2 = inductionVariable_2;
          inductionVariable_2 = inductionVariable_2 + 1 | 0;
          _this__u8e3s4.f9();
          _this__u8e3s4.k9(cx_0 + imul(i_2, 15) - 4, -155.0);
          _this__u8e3s4.o9(cx_0 + imul(i_2, 15) + 4, -166.0);
          _this__u8e3s4.i9(13394263, 5.3, 0.67 * amt_0);
        }
         while (inductionVariable_2 <= 1);
    }
    if (shades) {
      var tmp4 = eyeY + 95 * p.o6_1 + 49 * p.n6_1;
      // Inline function 'studio.roky.ddong.pet.layer' call
      var angle = p.o6_1 * 0.083;
      _this__u8e3s4.a9();
      _this__u8e3s4.b9(0.0, tmp4);
      if (!(angle === 0.0)) {
        _this__u8e3s4.c9(angle);
      }
      _this__u8e3s4.f9();
      M(_this__u8e3s4, -66, 0);
      Q(_this__u8e3s4, 0, -14, 66, 0);
      _this__u8e3s4.h9(2758165, 13.0);
      // Inline function 'studio.roky.ddong.pet.sides' call
      var s_0 = -1.0;
      // Inline function 'studio.roky.ddong.pet.layer' call
      _this__u8e3s4.a9();
      _this__u8e3s4.b9(0.0, 0.0);
      if (!(0.0 === 0.0)) {
        _this__u8e3s4.c9(0.0);
      }
      _this__u8e3s4.d9(s_0, 1.0);
      _this__u8e3s4.f9();
      M(_this__u8e3s4, 20, -27);
      Q(_this__u8e3s4, 63, -57, 161, -35);
      Q(_this__u8e3s4, 156, 58, 84, 56);
      Q(_this__u8e3s4, 20, 51, 20, -27);
      paintShade(_this__u8e3s4, 87.0, 49.0, 83.0, 6965574, 2105132, 13077316, 5.8);
      _this__u8e3s4.f9();
      M(_this__u8e3s4, 48, -15);
      Q(_this__u8e3s4, 79, -30, 139, -24);
      _this__u8e3s4.i9(16774885, 7.0, 0.32);
      _this__u8e3s4.e9();
      // Inline function 'studio.roky.ddong.pet.layer' call
      _this__u8e3s4.a9();
      _this__u8e3s4.b9(0.0, 0.0);
      if (!(0.0 === 0.0)) {
        _this__u8e3s4.c9(0.0);
      }
      _this__u8e3s4.d9(1.0, 1.0);
      _this__u8e3s4.f9();
      M(_this__u8e3s4, 20, -27);
      Q(_this__u8e3s4, 63, -57, 161, -35);
      Q(_this__u8e3s4, 156, 58, 84, 56);
      Q(_this__u8e3s4, 20, 51, 20, -27);
      paintShade(_this__u8e3s4, 87.0, 49.0, 83.0, 6965574, 2105132, 13077316, 5.8);
      _this__u8e3s4.f9();
      M(_this__u8e3s4, 48, -15);
      Q(_this__u8e3s4, 79, -30, 139, -24);
      _this__u8e3s4.i9(16774885, 7.0, 0.32);
      _this__u8e3s4.e9();
      _this__u8e3s4.e9();
    }
    if (hats && winter) {
      santa(_this__u8e3s4, p);
    } else if (hats) {
      // Inline function 'studio.roky.ddong.pet.layer' call
      var y = -593.0;
      _this__u8e3s4.a9();
      _this__u8e3s4.b9(0.0, y);
      if (!(0.0 === 0.0)) {
        _this__u8e3s4.c9(0.0);
      }
      _this__u8e3s4.d9(0.68, 0.73);
      _this__u8e3s4.b9(-616.0, -15.0);
      if (p.a6_1 === 2) {
        detectiveCap(_this__u8e3s4, p);
      }
      if (p.a6_1 === 5) {
        mortarboard(_this__u8e3s4, p);
      }
      _this__u8e3s4.e9();
    }
    _this__u8e3s4.e9();
  }
  function detectiveCap(_this__u8e3s4, p) {
    _init_properties_ScholarHead_kt__iuznlg();
    // Inline function 'studio.roky.ddong.pet.layer' call
    var angle = -0.068 + p.k6_1 * 0.09;
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(618.0, 129.0);
    if (!(angle === 0.0)) {
      _this__u8e3s4.c9(angle);
    }
    _this__u8e3s4.f9();
    M(_this__u8e3s4, -330, 137);
    C(_this__u8e3s4, -301, -43, -174, -138, 0, -138);
    C(_this__u8e3s4, 178, -142, 301, -51, 343, 141);
    Q(_this__u8e3s4, -36, 45, -330, 137);
    paintShade(_this__u8e3s4, -33.0, -123.0, 285.0, 16768145, 11427892, 5647649, 11.0);
    _this__u8e3s4.f9();
    M(_this__u8e3s4, -229, 8);
    Q(_this__u8e3s4, -3, -56, 236, 10);
    M(_this__u8e3s4, -294, 66);
    Q(_this__u8e3s4, 4, 2, 294, 76);
    M(_this__u8e3s4, -32, -129);
    Q(_this__u8e3s4, -121, -51, -117, 90);
    M(_this__u8e3s4, 32, -129);
    Q(_this__u8e3s4, 119, -52, 117, 90);
    _this__u8e3s4.i9(5647649, 15.0, 0.33);
    _this__u8e3s4.i9(16769454, 5.5, 0.71);
    oval(_this__u8e3s4, 0.0, -133.0, 41.0, 16.0);
    paintShape(_this__u8e3s4, 8274983, 5647649, 8.8);
    _this__u8e3s4.f9();
    M(_this__u8e3s4, -310, 122);
    Q(_this__u8e3s4, 35, 7, 329, 125);
    C(_this__u8e3s4, 395, 157, 328, 183, 244, 165);
    Q(_this__u8e3s4, 11, 113, -310, 122);
    paintShade(_this__u8e3s4, 0.0, 108.0, 264.0, 16437884, 11097911, 5647649, 10.0);
    _this__u8e3s4.e9();
  }
  function mortarboard(_this__u8e3s4, p) {
    _init_properties_ScholarHead_kt__iuznlg();
    // Inline function 'studio.roky.ddong.pet.layer' call
    var angle = -0.035 + p.k6_1 * 0.12;
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(615.0, 97.0);
    if (!(angle === 0.0)) {
      _this__u8e3s4.c9(angle);
    }
    _this__u8e3s4.f9();
    M(_this__u8e3s4, -277, 11);
    L(_this__u8e3s4, -276, 142);
    Q(_this__u8e3s4, 0, -73, 289, 136);
    L(_this__u8e3s4, 287, 0);
    Q(_this__u8e3s4, 0, -160, -277, 11);
    paintShade(_this__u8e3s4, -92.0, -42.0, 246.0, 4740741, 1384764, 2758165, 12.0);
    _this__u8e3s4.f9();
    M(_this__u8e3s4, -420, 6);
    L(_this__u8e3s4, -21, -176);
    Q(_this__u8e3s4, -1, -186, 22, -176);
    L(_this__u8e3s4, 426, 5);
    Q(_this__u8e3s4, 436, 15, 419, 23);
    L(_this__u8e3s4, 5, 149);
    Q(_this__u8e3s4, -3, 152, -19, 145);
    L(_this__u8e3s4, -420, 25);
    Q(_this__u8e3s4, -434, 14, -420, 6);
    paintShade(_this__u8e3s4, 84.0, -59.0, 337.0, 3361141, 1647935, 2758165, 13.0);
    _this__u8e3s4.f9();
    M(_this__u8e3s4, -397, 15);
    L(_this__u8e3s4, 0, -161);
    L(_this__u8e3s4, 402, 14);
    _this__u8e3s4.h9(16762963, 7.6);
    _this__u8e3s4.f9();
    M(_this__u8e3s4, 0, 4);
    L(_this__u8e3s4, 319, 46);
    L(_this__u8e3s4, 320, 144);
    _this__u8e3s4.h9(5647649, 20.0);
    _this__u8e3s4.h9(16762963, 11.7);
    dot(_this__u8e3s4, 0.0, 4.0, 26.0, 14.0, 13928482);
    dot(_this__u8e3s4, 0.0, 0.0, 17.0, 10.0, 16762963);
    var tmp = p.k6_1 * 0.86 + p.h6_1 * 0.6;
    // Inline function 'kotlin.math.sin' call
    var x = p.d7_1 * 3.0;
    // Inline function 'studio.roky.ddong.pet.layer' call
    var angle_0 = tmp + 0.054 * Math.sin(x);
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(321.0, 136.0);
    if (!(angle_0 === 0.0)) {
      _this__u8e3s4.c9(angle_0);
    }
    oval(_this__u8e3s4, 0.0, 6.0, 20.0, 20.0);
    paintShape(_this__u8e3s4, 16762963, 5647649, 6.5);
    _this__u8e3s4.f9();
    M(_this__u8e3s4, -17, 30);
    Q(_this__u8e3s4, -46, 64, -47, 175);
    Q(_this__u8e3s4, 2, 195, 48, 175);
    Q(_this__u8e3s4, 38, 61, 17, 30);
    paintShade(_this__u8e3s4, -11.0, 43.0, 127.0, 16771711, 15503139, 5647649, 7.1);
    var inductionVariable = -1;
    if (inductionVariable <= 1)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        _this__u8e3s4.f9();
        _this__u8e3s4.k9(i * 11.0, 46.0);
        _this__u8e3s4.o9(i * 22.0, 168.0);
        _this__u8e3s4.i9(13068066, 5.0, 0.65);
      }
       while (inductionVariable <= 1);
    _this__u8e3s4.e9();
    _this__u8e3s4.e9();
  }
  function scholarHead$_anonymous_$stamp_y99yha(cell, $this_layer, $faceB, index, dx, dy) {
    dx = dx === VOID ? 0.0 : dx;
    dy = dy === VOID ? 0.0 : dy;
    var pair = cell[index];
    $this_layer.da($faceB, pair.r4_1 - 301 | 0, pair.s4_1, 602, 623, -301 + dx, -606 + dy, 602.0, 623.0);
  }
  var properties_initialized_ScholarHead_kt_1jdb3e;
  function _init_properties_ScholarHead_kt__iuznlg() {
    if (!properties_initialized_ScholarHead_kt_1jdb3e) {
      properties_initialized_ScholarHead_kt_1jdb3e = true;
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      cellsA = [to(326, 0), to(939, 0), to(326, 627), to(939, 627)];
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      cellsB = [to(320, 0), to(938, 0), to(320, 627), to(938, 627)];
    }
  }
  function academicTools(_this__u8e3s4, p) {
    var containsArg = p.a6_1;
    if (!(1 <= containsArg ? containsArg <= 4 : false))
      return Unit_instance;
    var tmp;
    if (p.g7_1) {
      tmp = 0.0;
    } else {
      // Inline function 'kotlin.math.sin' call
      var x = p.d7_1 * 2.38;
      tmp = Math.sin(x);
    }
    var bob = tmp;
    var ink = 6569255;
    var gold = 16763219;
    var jade = 2781782;
    var tmp2 = p.y5_1;
    // Inline function 'studio.roky.ddong.pet.layer' call
    var y = p.f6_1;
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(tmp2, y);
    if (!(0.0 === 0.0)) {
      _this__u8e3s4.c9(0.0);
    }
    _this__u8e3s4.d9(p.i6_1, p.j6_1);
    var tmp_0;
    var tmp0 = p.e6_1;
    // Inline function 'kotlin.math.max' call
    var b = p.y6_1;
    if (Math.max(tmp0, b) < 0.01) {
      tmp_0 = !p.a7_1.equals(Move_HIGH_FIVE_getInstance());
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      // Inline function 'studio.roky.ddong.pet.layer' call
      var angle = p.h6_1;
      _this__u8e3s4.a9();
      _this__u8e3s4.b9(0.0, 0.0);
      if (!(angle === 0.0)) {
        _this__u8e3s4.c9(angle);
      }
      // Inline function 'studio.roky.ddong.pet.layer' call
      _this__u8e3s4.a9();
      _this__u8e3s4.b9(36.0, 17.0);
      if (!(0.0 === 0.0)) {
        _this__u8e3s4.c9(0.0);
      }
      _this__u8e3s4.f9();
      _this__u8e3s4.k9(-16.0, 0.0);
      _this__u8e3s4.o9(-20.0, 50.0);
      _this__u8e3s4.o9(0.0, 37.0);
      _this__u8e3s4.o9(19.0, 49.0);
      _this__u8e3s4.o9(15.0, 0.0);
      _this__u8e3s4.n9();
      _this__u8e3s4.p9(14569808);
      _this__u8e3s4.h9(ink, 2.5);
      oval(_this__u8e3s4, 0.0, 0.0, 23.0, 23.0);
      _this__u8e3s4.p9(gold);
      _this__u8e3s4.h9(ink, 2.4);
      star(_this__u8e3s4, 0.0, 0.0, 16.0, 16775898);
      _this__u8e3s4.e9();
      _this__u8e3s4.e9();
    }
    var tmp8 = 254.0 + 8 * bob;
    var tmp9 = -189.0 + 15 * bob;
    // Inline function 'studio.roky.ddong.pet.layer' call
    var angle_0 = bob * 0.1;
    _this__u8e3s4.a9();
    _this__u8e3s4.b9(tmp8, tmp9);
    if (!(angle_0 === 0.0)) {
      _this__u8e3s4.c9(angle_0);
    }
    dot(_this__u8e3s4, 0.0, 0.0, 80.0, 80.0, 16775902, 0.8);
    oval(_this__u8e3s4, 0.0, 0.0, 81.0, 81.0);
    _this__u8e3s4.i9(13402677, 4.0, 0.9);
    switch (p.a6_1) {
      case 1:
        _this__u8e3s4.f9();
        _this__u8e3s4.k9(0.0, 21.0);
        _this__u8e3s4.g9(-17.0, -4.0, -2.0, -31.0);
        _this__u8e3s4.h9(jade, 9.0);
        var _iterator__ex2g4s = listOf([-1.0, 1.0]).e();
        while (_iterator__ex2g4s.f()) {
          var i = _iterator__ex2g4s.g();
          var tmp1 = -4.0;
          // Inline function 'studio.roky.ddong.pet.layer' call
          var y_0 = -6.0;
          _this__u8e3s4.a9();
          _this__u8e3s4.b9(tmp1, y_0);
          if (!(0.0 === 0.0)) {
            _this__u8e3s4.c9(0.0);
          }
          _this__u8e3s4.d9(i, 1.0);
          _this__u8e3s4.f9();
          _this__u8e3s4.k9(0.0, 0.0);
          _this__u8e3s4.g9(1.0, -44.0, 50.0, -45.0);
          _this__u8e3s4.g9(45.0, 1.0, 0.0, 0.0);
          _this__u8e3s4.n9();
          _this__u8e3s4.p9(i > 0 ? 7914609 : 11653980);
          _this__u8e3s4.h9(jade, 4.0);
          _this__u8e3s4.e9();
        }

        _this__u8e3s4.f9();
        _this__u8e3s4.k9(-37.0, 12.0);
        _this__u8e3s4.o9(33.0, 12.0);
        _this__u8e3s4.o9(22.0, 55.0);
        _this__u8e3s4.o9(-22.0, 55.0);
        _this__u8e3s4.n9();
        _this__u8e3s4.p9(15766360);
        _this__u8e3s4.h9(ink, 5.0);
        dot(_this__u8e3s4, -10.0, 31.0, 4.0, 5.0, ink);
        dot(_this__u8e3s4, 9.0, 31.0, 4.0, 5.0, ink);
        break;
      case 2:
        _this__u8e3s4.f9();
        _this__u8e3s4.k9(9.0, 9.0);
        _this__u8e3s4.o9(45.0, 48.0);
        _this__u8e3s4.h9(ink, 29.0);
        _this__u8e3s4.h9(12218960, 17.0);
        oval(_this__u8e3s4, -14.0, -15.0, 44.0, 44.0);
        _this__u8e3s4.p9(12577520);
        _this__u8e3s4.h9(ink, 15.0);
        _this__u8e3s4.h9(gold, 7.0);
        star(_this__u8e3s4, -13.0, -14.0, 25.0, 16777215, 0.95, 0.2);
        break;
      case 3:
        // Inline function 'studio.roky.ddong.pet.layer' call

        _this__u8e3s4.a9();
        _this__u8e3s4.b9(0.0, 0.0);
        if (!(0.12 === 0.0)) {
          _this__u8e3s4.c9(0.12);
        }

        _this__u8e3s4.f9();
        _this__u8e3s4.k9(-43.0, -44.0);
        _this__u8e3s4.o9(43.0, -44.0);
        _this__u8e3s4.o9(43.0, 57.0);
        _this__u8e3s4.o9(-43.0, 57.0);
        _this__u8e3s4.n9();
        _this__u8e3s4.p9(16776950);
        _this__u8e3s4.h9(4479620, 10.0);
        _this__u8e3s4.f9();
        _this__u8e3s4.k9(-16.0, -45.0);
        _this__u8e3s4.o9(16.0, -45.0);
        _this__u8e3s4.h9(gold, 19.0);
        _this__u8e3s4.f9();
        _this__u8e3s4.k9(-24.0, -4.0);
        _this__u8e3s4.o9(-7.0, 11.0);
        _this__u8e3s4.o9(23.0, -18.0);
        _this__u8e3s4.h9(jade, 9.0);
        _this__u8e3s4.f9();
        _this__u8e3s4.k9(-21.0, 32.0);
        _this__u8e3s4.o9(20.0, 32.0);
        _this__u8e3s4.h9(6718119, 6.0);
        _this__u8e3s4.e9();
        break;
      default:
        _this__u8e3s4.f9();
        _this__u8e3s4.k9(-19.0, 27.0);
        _this__u8e3s4.g9(-33.0, -43.0, 53.0, -55.0);
        _this__u8e3s4.g9(42.0, -12.0, 28.0, 1.0);
        _this__u8e3s4.o9(10.0, 3.0);
        _this__u8e3s4.o9(20.0, 10.0);
        _this__u8e3s4.g9(5.0, 22.0, -19.0, 27.0);
        _this__u8e3s4.n9();
        _this__u8e3s4.p9(gold);
        _this__u8e3s4.h9(ink, 4.0);
        _this__u8e3s4.f9();
        _this__u8e3s4.k9(-35.0, 47.0);
        _this__u8e3s4.o9(27.0, -30.0);
        _this__u8e3s4.h9(ink, 6.0);
        _this__u8e3s4.f9();
        _this__u8e3s4.k9(-48.0, 56.0);
        _this__u8e3s4.g9(6.0, 36.0, 29.0, 54.0);
        _this__u8e3s4.h9(4342127, 6.0);
        break;
    }
    star(_this__u8e3s4, -73.0, -57.0, 19.0 + 3 * bob, gold);
    _this__u8e3s4.h9(ink, 2.5);
    star(_this__u8e3s4, 71.0, 57.0, 13.0 - 2 * bob, gold);
    _this__u8e3s4.h9(ink, 2.5);
    _this__u8e3s4.e9();
    _this__u8e3s4.e9();
  }
  function main() {
    var w = window;
    var canvas = w.document.getElementById('dunduni');
    var ctx = canvas.getContext('2d');
    var paper = new WebPaper(ctx);
    var pet = new Companion(Default_getInstance().f5());
    var bridge = {};
    var condition = {_v: Condition_HAPPY_getInstance()};
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_0 = get_namesKo();
    bridge.names = copyToArray(this_0);
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_1 = get_levels();
    bridge.levels = copyToArray(this_1);
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_2 = get_levelTalk();
    bridge.levelTalk = copyToArray(this_2);
    bridge.canReplay = main$lambda;
    bridge.nextReplay = main$lambda_0;
    // Inline function 'kotlin.collections.map' call
    var this_3 = get_entries();
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$(collectionSizeOrDefault(this_3, 10));
    var _iterator__ex2g4s = this_3.e();
    while (_iterator__ex2g4s.f()) {
      var item = _iterator__ex2g4s.g();
      var e = {};
      var line = endingKo(item);
      e.id = item.r_1;
      e.bit = item.t9_1;
      e.title = line.ha_1;
      e.line = line.ia_1;
      e.epilogue = line.ja_1;
      e.how = line.ka_1;
      destination.c(e);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    bridge.endings = copyToArray(destination);
    bridge.story = main$lambda_1;
    bridge.applyStory = main$lambda_2(condition);
    bridge.quip = main$lambda_3(condition, pet);
    var theatre = {_v: null};
    var filmPaper = {_v: null};
    var ending = {_v: null};
    bridge.startFilm = main$lambda_4(ending, theatre, filmPaper);
    bridge.film = main$lambda_5(theatre, filmPaper, ending);
    bridge.render = main$lambda_6(pet, canvas, ctx, paper, condition);
    bridge.configure = main$lambda_7(pet);
    bridge.down = main$lambda_8(pet);
    bridge.stroke = main$lambda_9(pet);
    bridge.glance = main$lambda_10(pet);
    bridge.inside = main$lambda_11(pet);
    bridge.up = main$lambda_12(pet);
    bridge.cancel = main$lambda_13(pet);
    bridge.show = main$lambda_14(pet);
    if (playRule(Place_GUARD_getInstance(), Request_OPEN_getInstance(), false, false, false).equals(Effect_OPEN_GUARD_getInstance()))
      bridge.guard = 'https://mcroky.github.io/roky-studio/anal-guard/';
    bridge.care = main$lambda_15;
    bridge.progress = main$lambda_16(pet);
    bridge.reward = main$lambda_17(pet);
    bridge.card = main$lambda_18;
    bridge.renderStudio = main$lambda_19(pet, canvas, ctx, paper, condition);
    bridge.studioActor = main$lambda_20;
    w.dunduniPlayer = bridge;
  }
  function main$lambda(archive, index, size) {
    return canReplay(archive, index, size);
  }
  function main$lambda_0(archive, index, size) {
    return nextReplay(archive, index, size);
  }
  function main$lambda_1(days, total, water, walk, rise, eat, all, specs, album) {
    var book = readStory(toLong(days), toLong(total), toLong(water), toLong(walk), toLong(rise), toLong(eat), all, specs, album);
    var r = {};
    r.state = book.fa_1.r_1;
    r.archive = book.ga_1;
    return r;
  }
  function main$lambda_2($condition) {
    return function (name) {
      $condition._v = valueOf_0(name);
      return Unit_instance;
    };
  }
  function main$lambda_3($condition, $pet) {
    return function (kind, turn, shades, winter, water, walk, rest, fiber) {
      return $condition._v.equals(Condition_GHOST_getInstance()) ? ghostQuip(turn) : $condition._v.equals(Condition_SULK_getInstance()) && (turn % 2 | 0) === 0 ? sulkQuip(turn / 2 | 0) : roomQuip(valueOf(kind), turn, $pet.h7_1.a6_1, shades, winter, water, walk, rest, fiber);
    };
  }
  function main$lambda_4($ending, $theatre, $filmPaper) {
    return function (c, index, stage, reduced, archive) {
      var tmp;
      if (!canReplay(archive, index, get_entries().h())) {
        $ending._v = null;
        $theatre._v = null;
        $filmPaper._v = null;
        return false;
      }
      var end = get_entries().k(index);
      $ending._v = end;
      $filmPaper._v = new WebPaper(c.getContext('2d'));
      // Inline function 'kotlin.apply' call
      var this_0 = new Companion();
      this_0.p8(end.equals(Ending_GHOST_getInstance()) ? stage : 5);
      this_0.r8(false, reduced);
      this_0.t8(end.equals(Ending_MARATHON_getInstance()) ? Move_WALK_getInstance() : Move_WAVE_getInstance());
      $theatre._v = this_0;
      return true;
    };
  }
  function main$lambda_5($theatre, $filmPaper, $ending) {
    return function (c, dt, faceB) {
      var g = c.getContext('2d');
      var width = c.width;
      var height = c.height;
      g.setTransform(width / 1536.0, 0, 0, height / 1024.0, 0, 0);
      g.clearRect(0, 0, 1536, 1024);
      g.lineJoin = 'round';
      g.lineCap = 'round';
      var tmp0_safe_receiver = $theatre._v;
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        var tmp0_safe_receiver_0 = $filmPaper._v;
        var tmp;
        if (tmp0_safe_receiver_0 == null) {
          tmp = null;
        } else {
          drawRoomActor(tmp0_safe_receiver_0, tmp0_safe_receiver.z8(dt), faceB, false, false, false, false, false, Condition_HAPPY_getInstance(), $ending._v);
          tmp = Unit_instance;
        }
      }
      return Unit_instance;
    };
  }
  function main$lambda_6($pet, $canvas, $ctx, $paper, $condition) {
    return function (dt, bow, pillow, faceB, shades, winter) {
      var p = $pet.z8(dt);
      var width = $canvas.width;
      var height = $canvas.height;
      $ctx.setTransform(width / 1536.0, 0, 0, height / 1024.0, 0, 0);
      $ctx.lineCap = 'round';
      $ctx.lineJoin = 'round';
      $ctx.clearRect(0, 0, 1536, 1024);
      drawRoomActor($paper, p, faceB, bow, pillow, false, shades, winter, $condition._v, null);
      return p.a7_1.r_1;
    };
  }
  function main$lambda_7($pet) {
    return function (reduced) {
      $pet.r8(false, reduced);
      return Unit_instance;
    };
  }
  function main$lambda_8($pet) {
    return function (x, y) {
      var tmp;
      if (playRule(Place_HOME_getInstance(), Request_TOUCH_getInstance(), false, false, false).equals(Effect_EXPRESS_getInstance())) {
        $pet.w8(x, y);
        tmp = Unit_instance;
      }
      return $pet.i7_1.r_1;
    };
  }
  function main$lambda_9($pet) {
    return function (x, y) {
      return $pet.x8(x, y).r_1;
    };
  }
  function main$lambda_10($pet) {
    return function (x, y) {
      $pet.v8(x, y);
      return Unit_instance;
    };
  }
  function main$lambda_11($pet) {
    return function (x, y) {
      return $pet.u8(x, y);
    };
  }
  function main$lambda_12($pet) {
    return function () {
      $pet.y8();
      return Unit_instance;
    };
  }
  function main$lambda_13($pet) {
    return function () {
      $pet.s8();
      return Unit_instance;
    };
  }
  function main$lambda_14($pet) {
    return function (kind) {
      var action;
      switch (kind) {
        case 'SIP':
          action = Move_SIP_getInstance();
          break;
        case 'RISE':
          action = Move_RISE_getInstance();
          break;
        case 'EAT':
          action = Move_EAT_getInstance();
          break;
        case 'TICKLE':
          action = Move_TICKLE_getInstance();
          break;
        case 'HIGH_FIVE':
          action = Move_HIGH_FIVE_getInstance();
          break;
        case 'KICK':
          action = Move_KICK_getInstance();
          break;
        case 'GLASSES':
          action = Move_GLASSES_getInstance();
          break;
        case 'JUMP':
          action = Move_JUMP_getInstance();
          break;
        case 'CHEEK':
          action = Move_CHEEK_getInstance();
          break;
        case 'WALK':
          action = Move_WALK_getInstance();
          break;
        case 'REST':
          action = Move_REST_getInstance();
          break;
        case 'GIFT':
          action = Move_GIFT_getInstance();
          break;
        case 'PET':
          action = Move_PET_getInstance();
          break;
        case 'WAVE':
          action = Move_WAVE_getInstance();
          break;
        default:
          action = Move_ARRIVE_getInstance();
          break;
      }
      $pet.t8(action);
      return $pet.i7_1.r_1;
    };
  }
  function main$lambda_15(checked, done) {
    return careDecision(checked, done).r_1;
  }
  function main$lambda_16($pet) {
    return function (count) {
      var progress = growth(toLong(count));
      $pet.p8(progress.v9_1);
      var o = {};
      o.stage = progress.v9_1;
      o.goal = progress.x9_1.f1();
      o.remaining = progress.z9().f1();
      o.earned = progress.aa().f1();
      o.span = progress.ba().f1();
      return o;
    };
  }
  function main$lambda_17($pet) {
    return function (levelUp) {
      $pet.q8(levelUp);
      return Unit_instance;
    };
  }
  function main$lambda_18(c, stage, faceB, shades, winter) {
    var g = c.getContext('2d');
    var postcard = new WebPaper(g);
    var figure = new Companion();
    figure.p8(stage);
    figure.r8(false, true);
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, c.width, c.height);
    var factor = c.height / 955.0;
    g.setTransform(factor, 0, 0, factor, c.width / 2 - 714.0 * factor, c.height - 913.0 * factor);
    g.lineJoin = 'round';
    g.lineCap = 'round';
    drawScholar(postcard, figure.h7_1, faceB, VOID, VOID, shades, winter);
    return Unit_instance;
  }
  function main$lambda_19($pet, $canvas, $ctx, $paper, $condition) {
    return function (dt, bow, pillow, faceB, shades, winter, badge, night) {
      var p = $pet.z8(dt);
      var width = $canvas.width;
      var height = $canvas.height;
      $ctx.setTransform(width / 1536.0, 0, 0, height / 1024.0, 0, 0);
      $ctx.lineCap = 'round';
      $ctx.lineJoin = 'round';
      $ctx.clearRect(0, 0, 1536, 1024);
      drawRoomActor($paper, p, faceB, bow, pillow, night, shades, winter, $condition._v, null);
      var tmp;
      if (badge && !$condition._v.equals(Condition_GHOST_getInstance())) {
        academicTools($paper, p);
        tmp = Unit_instance;
      }
      return p.a7_1.r_1;
    };
  }
  function main$lambda_20(c, stage, move, reduced, badge) {
    var local = new Companion();
    var screen = new WebPaper(c.getContext('2d'));
    local.p8(stage);
    local.r8(false, reduced);
    local.t8(valueOf(move));
    var draw = main$lambda$lambda(local, screen, badge);
    return draw;
  }
  function main$lambda$lambda($local, $screen, $badge) {
    return function (seconds, faceB, bow, pillow, shades, winter) {
      var pose = $local.z8(seconds);
      drawRoomActor($screen, pose, faceB, bow, pillow, false, shades, winter, Condition_HAPPY_getInstance(), null);
      var tmp;
      if ($badge) {
        academicTools($screen, pose);
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function mainWrapper() {
    main();
  }
  function rgb(c) {
    return '#' + padStart(toString_0(c, 16), 6, _Char___init__impl__6a9atx(48));
  }
  function texture(ctx) {
    var tile = document.createElement('canvas');
    tile.width = 128;
    tile.height = 128;
    var t = tile.getContext('2d');
    t.lineWidth = 1.47;
    t.lineCap = 'round';
    var r = Random(518);
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 3890)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var x = r.j5() * 128;
        var y = r.j5() * 128;
        var d = r.j5() * 5.6 + 0.55;
        var a = r.j5() * 0.42 + 0.05;
        var color = r.i5() ? 16776410 : 10766121;
        texture$stroke(t, x, y, x + d, y - d * 0.7, a, color);
      }
       while (inductionVariable < 3890);
    return ctx.createPattern(tile, 'repeat');
  }
  function WebPaper(ctx) {
    this.la_1 = ctx;
    this.ma_1 = texture(this.la_1);
    this.na_1 = document.getElementById('face-a');
    this.oa_1 = document.getElementById('face-b');
  }
  protoOf(WebPaper).a9 = function () {
    this.la_1.save();
  };
  protoOf(WebPaper).e9 = function () {
    this.la_1.restore();
  };
  protoOf(WebPaper).b9 = function (x, y) {
    this.la_1.translate(x, y);
  };
  protoOf(WebPaper).c9 = function (radians) {
    this.la_1.rotate(radians);
  };
  protoOf(WebPaper).d9 = function (x, y) {
    this.la_1.scale(x, y);
  };
  protoOf(WebPaper).f9 = function () {
    this.la_1.beginPath();
  };
  protoOf(WebPaper).k9 = function (x, y) {
    this.la_1.moveTo(x, y);
  };
  protoOf(WebPaper).o9 = function (x, y) {
    this.la_1.lineTo(x, y);
  };
  protoOf(WebPaper).g9 = function (x1, y1, x2, y2) {
    this.la_1.quadraticCurveTo(x1, y1, x2, y2);
  };
  protoOf(WebPaper).m9 = function (x1, y1, x2, y2, x3, y3) {
    this.la_1.bezierCurveTo(x1, y1, x2, y2, x3, y3);
  };
  protoOf(WebPaper).n9 = function () {
    this.la_1.closePath();
  };
  protoOf(WebPaper).ca = function () {
    this.la_1.clip();
  };
  protoOf(WebPaper).da = function (b, sx, sy, sw, sh, x, y, w, h) {
    this.la_1.globalAlpha = 1.0;
    this.la_1.drawImage(b ? this.oa_1 : this.na_1, sx, sy, sw, sh, x, y, w, h);
  };
  protoOf(WebPaper).l9 = function (rgb_0, opacity) {
    this.la_1.globalAlpha = coerceIn(opacity, 0.0, 1.0);
    this.la_1.fillStyle = rgb(rgb_0);
    this.la_1.fill();
  };
  protoOf(WebPaper).i9 = function (rgb_0, weight, opacity) {
    this.la_1.globalAlpha = coerceIn(opacity, 0.0, 1.0);
    this.la_1.lineWidth = weight;
    this.la_1.strokeStyle = rgb(rgb_0);
    this.la_1.stroke();
  };
  protoOf(WebPaper).q9 = function (x, y, radius, inner, outer, opacity) {
    var g = this.la_1.createRadialGradient(x, y, 0, x, y, radius);
    g.addColorStop(0, rgb(inner));
    g.addColorStop(1, rgb(outer));
    this.la_1.globalAlpha = coerceIn(opacity, 0.0, 1.0);
    this.la_1.fillStyle = g;
    this.la_1.fill();
  };
  protoOf(WebPaper).ea = function (opacity) {
    this.la_1.fillStyle = this.ma_1;
    this.la_1.globalAlpha = coerceIn(opacity, 0.0, 1.0);
    this.la_1.fill();
  };
  function texture$stroke(t, x, y, x2, y2, a, c) {
    t.globalAlpha = a;
    t.strokeStyle = rgb(c);
    t.beginPath();
    t.moveTo(x, y);
    t.lineTo(x2, y2);
    t.stroke();
  }
  //region block: post-declaration
  protoOf(WebPaper).p9 = fill$default;
  protoOf(WebPaper).h9 = line$default;
  protoOf(WebPaper).j9 = radial$default;
  //endregion
  mainWrapper();
  return _;
}(typeof globalThis['Ddongmagochi:petweb'] === 'undefined' ? {} : globalThis['Ddongmagochi:petweb'], globalThis['kotlin-kotlin-stdlib']);
