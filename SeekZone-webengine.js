(function (root, factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'));
  else {
    if (typeof this['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'SeekZone:webengine'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'SeekZone:webengine'.");
    }
    root['SeekZone:webengine'] = factory(typeof this['SeekZone:webengine'] === 'undefined' ? {} : this['SeekZone:webengine'], this['kotlin-kotlin-stdlib']);
  }
}(this, function (_, kotlin_kotlin) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var hypot = Math.hypot;
  var coerceAtLeast = kotlin_kotlin.$_$.o2;
  var Unit_instance = kotlin_kotlin.$_$.o;
  var ArrayList_init_$Create$ = kotlin_kotlin.$_$.c;
  var compareTo = kotlin_kotlin.$_$.s1;
  var VOID = kotlin_kotlin.$_$.a;
  var Default_getInstance = kotlin_kotlin.$_$.m;
  var listOf = kotlin_kotlin.$_$.c1;
  var Long = kotlin_kotlin.$_$.m3;
  var LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.d;
  var protoOf = kotlin_kotlin.$_$.h2;
  var classMeta = kotlin_kotlin.$_$.r1;
  var setMetadataFor = kotlin_kotlin.$_$.i2;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.s;
  var ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.b;
  var Collection = kotlin_kotlin.$_$.p;
  var isInterface = kotlin_kotlin.$_$.a2;
  var coerceAtLeast_0 = kotlin_kotlin.$_$.p2;
  var toLong = kotlin_kotlin.$_$.j2;
  var coerceAtMost = kotlin_kotlin.$_$.r2;
  var plus = kotlin_kotlin.$_$.f1;
  var numberToLong = kotlin_kotlin.$_$.f2;
  var to = kotlin_kotlin.$_$.s3;
  var plus_0 = kotlin_kotlin.$_$.d1;
  var coerceAtLeast_1 = kotlin_kotlin.$_$.q2;
  var roundToInt = kotlin_kotlin.$_$.m2;
  var randomOrNull = kotlin_kotlin.$_$.g1;
  var coerceIn = kotlin_kotlin.$_$.u2;
  var toMutableList = kotlin_kotlin.$_$.m1;
  var checkCountOverflow = kotlin_kotlin.$_$.q;
  var coerceAtMost_0 = kotlin_kotlin.$_$.s2;
  var random = kotlin_kotlin.$_$.h1;
  var firstOrNull = kotlin_kotlin.$_$.v;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.r3;
  var emptyList = kotlin_kotlin.$_$.t;
  var shuffled = kotlin_kotlin.$_$.j1;
  var equals = kotlin_kotlin.$_$.u1;
  var checkIndexOverflow = kotlin_kotlin.$_$.r;
  var getOrNull = kotlin_kotlin.$_$.y;
  var plus_1 = kotlin_kotlin.$_$.e1;
  var until = kotlin_kotlin.$_$.w2;
  var takeLast = kotlin_kotlin.$_$.k1;
  var objectMeta = kotlin_kotlin.$_$.g2;
  var THROW_CCE = kotlin_kotlin.$_$.n3;
  var isCharSequence = kotlin_kotlin.$_$.z1;
  var trim = kotlin_kotlin.$_$.k3;
  var toString = kotlin_kotlin.$_$.k2;
  var isBlank = kotlin_kotlin.$_$.z2;
  var listOf_0 = kotlin_kotlin.$_$.b1;
  var take = kotlin_kotlin.$_$.h3;
  var get_lastIndex = kotlin_kotlin.$_$.a1;
  var emptyMap = kotlin_kotlin.$_$.u;
  var toIntOrNull = kotlin_kotlin.$_$.i3;
  var toLongOrNull = kotlin_kotlin.$_$.j3;
  var coerceIn_0 = kotlin_kotlin.$_$.v2;
  var toSet = kotlin_kotlin.$_$.n1;
  var joinToString = kotlin_kotlin.$_$.z;
  var toList = kotlin_kotlin.$_$.l1;
  var THROW_IAE = kotlin_kotlin.$_$.o3;
  var Enum = kotlin_kotlin.$_$.l3;
  var setOf = kotlin_kotlin.$_$.i1;
  var enumEntries = kotlin_kotlin.$_$.o1;
  var getNumberHashCode = kotlin_kotlin.$_$.w1;
  var getStringHashCode = kotlin_kotlin.$_$.x1;
  var getBooleanHashCode = kotlin_kotlin.$_$.v1;
  var hashCode = kotlin_kotlin.$_$.y1;
  var coerceIn_1 = kotlin_kotlin.$_$.t2;
  var Triple = kotlin_kotlin.$_$.p3;
  var DoubleCompanionObject_instance = kotlin_kotlin.$_$.l;
  var first = kotlin_kotlin.$_$.w;
  var NoSuchElementException_init_$Create$ = kotlin_kotlin.$_$.g;
  var json = kotlin_kotlin.$_$.c2;
  var isNumber = kotlin_kotlin.$_$.b2;
  var numberToDouble = kotlin_kotlin.$_$.d2;
  var Companion_instance = kotlin_kotlin.$_$.n;
  var _Result___init__impl__xyqfz8 = kotlin_kotlin.$_$.i;
  var createFailure = kotlin_kotlin.$_$.q3;
  var _Result___get_value__impl__bjfvqg = kotlin_kotlin.$_$.k;
  var _Result___get_isFailure__impl__jpiriv = kotlin_kotlin.$_$.j;
  var numberToInt = kotlin_kotlin.$_$.e2;
  var defineProp = kotlin_kotlin.$_$.t1;
  var StringBuilder_init_$Create$ = kotlin_kotlin.$_$.e;
  var charSequenceGet = kotlin_kotlin.$_$.p1;
  var get_PI = kotlin_kotlin.$_$.l2;
  var StringBuilder_init_$Create$_0 = kotlin_kotlin.$_$.f;
  var StringBuilder = kotlin_kotlin.$_$.x2;
  var contains = kotlin_kotlin.$_$.y2;
  var _Char___init__impl__6a9atx = kotlin_kotlin.$_$.h;
  var getOrNull_0 = kotlin_kotlin.$_$.x;
  var substringAfterLast = kotlin_kotlin.$_$.e3;
  var charSequenceLength = kotlin_kotlin.$_$.q1;
  var isDigit = kotlin_kotlin.$_$.a3;
  var substringAfter = kotlin_kotlin.$_$.f3;
  var padStart = kotlin_kotlin.$_$.b3;
  var round = kotlin_kotlin.$_$.n2;
  var substringBefore = kotlin_kotlin.$_$.g3;
  var removePrefix = kotlin_kotlin.$_$.c3;
  var repeat = kotlin_kotlin.$_$.d3;
  //endregion
  //region block: pre-declaration
  setMetadataFor(BotAiEngine, 'BotAiEngine', classMeta, VOID, VOID, BotAiEngine);
  setMetadataFor(Companion, 'Companion', objectMeta);
  setMetadataFor(GameEngine, 'GameEngine', classMeta, VOID, VOID, GameEngine);
  setMetadataFor(GameMode, 'GameMode', classMeta, Enum);
  setMetadataFor(PlayerRole, 'PlayerRole', classMeta, Enum);
  setMetadataFor(ItemSide, 'ItemSide', classMeta, Enum);
  setMetadataFor(TacticalItemType, 'TacticalItemType', classMeta, Enum);
  setMetadataFor(TaggingMethod, 'TaggingMethod', classMeta, Enum);
  setMetadataFor(CreditsMode, 'CreditsMode', classMeta, Enum);
  setMetadataFor(ZoneShape, 'ZoneShape', classMeta, Enum);
  setMetadataFor(ZoneShiftMode, 'ZoneShiftMode', classMeta, Enum);
  setMetadataFor(PingTargetFilter, 'PingTargetFilter', classMeta, Enum);
  setMetadataFor(TransportMode, 'TransportMode', classMeta, Enum);
  setMetadataFor(MatchPhase, 'MatchPhase', classMeta, Enum);
  setMetadataFor(LatLon, 'LatLon', classMeta, VOID, VOID, LatLon);
  setMetadataFor(PlayerState, 'PlayerState', classMeta, VOID, VOID, PlayerState);
  setMetadataFor(DeployedObject, 'DeployedObject', classMeta);
  setMetadataFor(AirdropCrate, 'AirdropCrate', classMeta);
  setMetadataFor(MeteorHazard, 'MeteorHazard', classMeta);
  setMetadataFor(GpsTaskNode, 'GpsTaskNode', classMeta);
  setMetadataFor(FlagState, 'FlagState', classMeta);
  setMetadataFor(CureZoneState, 'CureZoneState', classMeta, VOID, VOID, CureZoneState);
  setMetadataFor(DisputeRequest, 'DisputeRequest', classMeta);
  setMetadataFor(AlertBanner, 'AlertBanner', classMeta);
  setMetadataFor(ChatMessage, 'ChatMessage', classMeta);
  setMetadataFor(QuickPingMarker, 'QuickPingMarker', classMeta);
  setMetadataFor(MatchConfig, 'MatchConfig', classMeta, VOID, VOID, MatchConfig);
  setMetadataFor(MatchState, 'MatchState', classMeta, VOID, VOID, MatchState);
  setMetadataFor(TrackSample, 'TrackSample', classMeta);
  setMetadataFor(MatchEvent, 'MatchEvent', classMeta);
  setMetadataFor(ZoneSnapshot, 'ZoneSnapshot', classMeta);
  setMetadataFor(MatchRecord, 'MatchRecord', classMeta);
  setMetadataFor(PlayerIntent, 'PlayerIntent', classMeta);
  setMetadataFor(GeoMath, 'GeoMath', objectMeta);
  setMetadataFor(WebEngineBridge, 'WebEngineBridge', objectMeta);
  setMetadataFor(Room, 'Room', classMeta);
  setMetadataFor(Companion_0, 'Companion', objectMeta);
  setMetadataFor(JsUuid, 'JsUuid', classMeta);
  setMetadataFor(JMath, 'JMath', objectMeta);
  //endregion
  function chooseBotTarget($this, bot, state, now) {
    var zoneCenter = new LatLon(state.v8_1, state.w8_1);
    var safeRadius = coerceAtLeast(state.x8_1 * 0.85, 15.0);
    var useCustomPoly = (state.n8_1.la_1.equals(ZoneShape_CUSTOM_AREA_getInstance()) ? state.n8_1.ma_1.s() >= 3 : false) ? state.t8_1 === 1 : false;
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var tmp0_iterator = state.o9_1.n();
      while (tmp0_iterator.o()) {
        var element = tmp0_iterator.p();
        // Inline function 'com.seekzone.app.engine.BotAiEngine.chooseBotTarget.<anonymous>' call
        if ((element.oe_1.equals(TacticalItemType_NUKE_getInstance()) ? !element.we_1 : false) ? GeoMath_instance.ye(bot.yc_1, bot.zc_1, element.re_1, element.se_1) < element.te_1 + 12.0 : false) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    var dangerNuke = tmp$ret$1;
    if (!(dangerNuke == null)) {
      var awayBearing = GeoMath_instance.ze(dangerNuke.re_1, dangerNuke.se_1, bot.yc_1, bot.zc_1);
      return GeoMath_instance.af(bot.yc_1, bot.zc_1, awayBearing, 45.0);
    }
    var tmp$ret$3;
    $l$block_0: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var tmp0_iterator_0 = state.q9_1.n();
      while (tmp0_iterator_0.o()) {
        var element_0 = tmp0_iterator_0.p();
        // Inline function 'com.seekzone.app.engine.BotAiEngine.chooseBotTarget.<anonymous>' call
        if (!element_0.if_1 ? GeoMath_instance.ye(bot.yc_1, bot.zc_1, element_0.cf_1, element_0.df_1) < element_0.ef_1 + 15.0 : false) {
          tmp$ret$3 = element_0;
          break $l$block_0;
        }
      }
      tmp$ret$3 = null;
    }
    var dangerMeteor = tmp$ret$3;
    if (!(dangerMeteor == null)) {
      var awayBearing_0 = GeoMath_instance.ze(dangerMeteor.cf_1, dangerMeteor.df_1, bot.yc_1, bot.zc_1);
      return GeoMath_instance.af(bot.yc_1, bot.zc_1, awayBearing_0, 50.0);
    }
    if (useCustomPoly) {
      if (!GeoMath_instance.lf(bot.yc_1, bot.zc_1, state.n8_1.ma_1))
        return zoneCenter;
    } else {
      var distFromCenter = GeoMath_instance.ye(bot.yc_1, bot.zc_1, zoneCenter.jf_1, zoneCenter.kf_1);
      if (distFromCenter > safeRadius)
        return zoneCenter;
    }
    switch (state.n8_1.ha_1.v5_1) {
      case 3:
        var myTeam = bot.wc_1.equals(PlayerRole_RED_TEAM_getInstance()) ? 'RED' : 'BLUE';
        var enemyTeam = myTeam === 'RED' ? 'BLUE' : 'RED';
        var tmp$ret$5;
        $l$block_1: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_1 = state.s9_1.n();
          while (tmp0_iterator_1.o()) {
            var element_1 = tmp0_iterator_1.p();
            // Inline function 'com.seekzone.app.engine.BotAiEngine.chooseBotTarget.<anonymous>' call
            if (element_1.mf_1 === myTeam) {
              tmp$ret$5 = element_1;
              break $l$block_1;
            }
          }
          tmp$ret$5 = null;
        }

        var myBase = tmp$ret$5;
        var tmp$ret$7;
        $l$block_2: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_2 = state.s9_1.n();
          while (tmp0_iterator_2.o()) {
            var element_2 = tmp0_iterator_2.p();
            // Inline function 'com.seekzone.app.engine.BotAiEngine.chooseBotTarget.<anonymous>' call
            if (element_2.mf_1 === enemyTeam) {
              tmp$ret$7 = element_2;
              break $l$block_2;
            }
          }
          tmp$ret$7 = null;
        }

        var enemyFlag = tmp$ret$7;
        if (!(bot.ee_1 == null) ? !(myBase == null) : false)
          return new LatLon(myBase.nf_1, myBase.of_1);
        if (!(enemyFlag == null) ? enemyFlag.rf_1 == null : false)
          return new LatLon(enemyFlag.pf_1, enemyFlag.qf_1);
        break;
      case 2:
        if (bot.wc_1.equals(PlayerRole_SURVIVOR_getInstance()) ? state.v9_1.wf_1 : false) {
          return new LatLon(state.v9_1.sf_1, state.v9_1.tf_1);
        }

        break;
      case 5:
        if (bot.wc_1.equals(PlayerRole_HIDER_getInstance())) {
          var tmp$ret$9;
          $l$block_3: {
            // Inline function 'kotlin.collections.firstOrNull' call
            var tmp0_iterator_3 = state.n9_1.n();
            while (tmp0_iterator_3.o()) {
              var element_3 = tmp0_iterator_3.p();
              // Inline function 'com.seekzone.app.engine.BotAiEngine.chooseBotTarget.<anonymous>' call
              if (((element_3.nd_1 ? !element_3.vc_1 : false) ? element_3.od_1 : false) ? !(element_3.pc_1 === bot.pc_1) : false) {
                tmp$ret$9 = element_3;
                break $l$block_3;
              }
            }
            tmp$ret$9 = null;
          }
          var frozenMate = tmp$ret$9;
          if (!(frozenMate == null))
            return new LatLon(frozenMate.yc_1, frozenMate.zc_1);
        }

        break;
      case 9:
        if (bot.wc_1.equals(PlayerRole_INNOCENT_getInstance()) ? true : bot.wc_1.equals(PlayerRole_SHERIFF_getInstance())) {
          var tmp$ret$11;
          $l$block_4: {
            // Inline function 'kotlin.collections.firstOrNull' call
            var tmp0_iterator_4 = state.r9_1.n();
            while (tmp0_iterator_4.o()) {
              var element_4 = tmp0_iterator_4.p();
              // Inline function 'com.seekzone.app.engine.BotAiEngine.chooseBotTarget.<anonymous>' call
              if (!element_4.bg_1.t(bot.pc_1)) {
                tmp$ret$11 = element_4;
                break $l$block_4;
              }
            }
            tmp$ret$11 = null;
          }
          var todo = tmp$ret$11;
          if (!(todo == null))
            return new LatLon(todo.zf_1, todo.ag_1);
        }

        break;
      case 4:
        var tmp$ret$13;
        $l$block_5: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_5 = state.n9_1.n();
          while (tmp0_iterator_5.o()) {
            var element_5 = tmp0_iterator_5.p();
            // Inline function 'com.seekzone.app.engine.BotAiEngine.chooseBotTarget.<anonymous>' call
            if (element_5.pc_1 === bot.fe_1 ? element_5.nd_1 : false) {
              tmp$ret$13 = element_5;
              break $l$block_5;
            }
          }
          tmp$ret$13 = null;
        }

        var mark = tmp$ret$13;
        if (!(mark == null))
          return new LatLon(mark.dd_1, mark.ed_1);
        break;
      default:
        break;
    }
    if (bot.wc_1.gg() ? state.o8_1.equals(MatchPhase_ACTIVE_getInstance()) : false) {
      var tmp$ret$17;
      $l$block_7: {
        // Inline function 'kotlin.collections.minByOrNull' call
        // Inline function 'kotlin.collections.filter' call
        // Inline function 'kotlin.collections.filterTo' call
        var this_0 = state.n9_1;
        var destination = ArrayList_init_$Create$();
        var tmp0_iterator_6 = this_0.n();
        while (tmp0_iterator_6.o()) {
          var element_6 = tmp0_iterator_6.p();
          // Inline function 'com.seekzone.app.engine.BotAiEngine.chooseBotTarget.<anonymous>' call
          if ((((((element_6.nd_1 ? !element_6.vc_1 : false) ? !(element_6.pc_1 === bot.pc_1) : false) ? !element_6.od_1 : false) ? element_6.qd_1.j5(now) < 0 : false) ? element_6.td_1.j5(now) < 0 : false) ? isValidBotPrey($this, bot, element_6, state.n8_1.ha_1) : false) {
            destination.k(element_6);
          }
        }
        var iterator = destination.n();
        if (!iterator.o()) {
          tmp$ret$17 = null;
          break $l$block_7;
        }
        var minElem = iterator.p();
        if (!iterator.o()) {
          tmp$ret$17 = minElem;
          break $l$block_7;
        }
        // Inline function 'com.seekzone.app.engine.BotAiEngine.chooseBotTarget.<anonymous>' call
        var it = minElem;
        var minValue = GeoMath_instance.ye(bot.yc_1, bot.zc_1, it.dd_1, it.ed_1);
        do {
          var e = iterator.p();
          // Inline function 'com.seekzone.app.engine.BotAiEngine.chooseBotTarget.<anonymous>' call
          var v = GeoMath_instance.ye(bot.yc_1, bot.zc_1, e.dd_1, e.ed_1);
          if (compareTo(minValue, v) > 0) {
            minElem = e;
            minValue = v;
          }
        }
         while (iterator.o());
        tmp$ret$17 = minElem;
      }
      var prey = tmp$ret$17;
      if (!(prey == null)) {
        var targetLat = state.n8_1.ha_1.equals(GameMode_MR_X_HUNT_getInstance()) ? prey.bd_1 : prey.dd_1;
        var targetLon = state.n8_1.ha_1.equals(GameMode_MR_X_HUNT_getInstance()) ? prey.cd_1 : prey.ed_1;
        if (!(targetLat === 0.0))
          return new LatLon(targetLat, targetLon);
      }
    }
    if (!bot.wc_1.gg() ? state.o8_1.equals(MatchPhase_ACTIVE_getInstance()) : false) {
      var tmp$ret$23;
      $l$block_9: {
        // Inline function 'kotlin.collections.minByOrNull' call
        // Inline function 'kotlin.collections.filter' call
        // Inline function 'kotlin.collections.filterTo' call
        var this_1 = state.n9_1;
        var destination_0 = ArrayList_init_$Create$();
        var tmp0_iterator_7 = this_1.n();
        while (tmp0_iterator_7.o()) {
          var element_7 = tmp0_iterator_7.p();
          // Inline function 'com.seekzone.app.engine.BotAiEngine.chooseBotTarget.<anonymous>' call
          if (((element_7.nd_1 ? !element_7.vc_1 : false) ? !(element_7.pc_1 === bot.pc_1) : false) ? element_7.wc_1.gg() : false) {
            destination_0.k(element_7);
          }
        }
        var iterator_0 = destination_0.n();
        if (!iterator_0.o()) {
          tmp$ret$23 = null;
          break $l$block_9;
        }
        var minElem_0 = iterator_0.p();
        if (!iterator_0.o()) {
          tmp$ret$23 = minElem_0;
          break $l$block_9;
        }
        // Inline function 'com.seekzone.app.engine.BotAiEngine.chooseBotTarget.<anonymous>' call
        var it_0 = minElem_0;
        var minValue_0 = GeoMath_instance.ye(bot.yc_1, bot.zc_1, it_0.yc_1, it_0.zc_1);
        do {
          var e_0 = iterator_0.p();
          // Inline function 'com.seekzone.app.engine.BotAiEngine.chooseBotTarget.<anonymous>' call
          var v_0 = GeoMath_instance.ye(bot.yc_1, bot.zc_1, e_0.yc_1, e_0.zc_1);
          if (compareTo(minValue_0, v_0) > 0) {
            minElem_0 = e_0;
            minValue_0 = v_0;
          }
        }
         while (iterator_0.o());
        tmp$ret$23 = minElem_0;
      }
      var threat = tmp$ret$23;
      if (!(threat == null) ? GeoMath_instance.ye(bot.yc_1, bot.zc_1, threat.yc_1, threat.zc_1) < 95.0 : false) {
        var fleeBearing = GeoMath_instance.ze(threat.yc_1, threat.zc_1, bot.yc_1, bot.zc_1);
        var cand = GeoMath_instance.af(bot.yc_1, bot.zc_1, fleeBearing, 45.0);
        if (GeoMath_instance.ye(cand.jf_1, cand.kf_1, zoneCenter.jf_1, zoneCenter.kf_1) <= safeRadius)
          return cand;
      }
    }
    if ((state.n8_1.ha_1.equals(GameMode_SARDINES_getInstance()) ? bot.wc_1.equals(PlayerRole_SEEKER_getInstance()) : false) ? state.o8_1.equals(MatchPhase_ACTIVE_getInstance()) : false) {
      var tmp$ret$27;
      $l$block_10: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var tmp0_iterator_8 = state.n9_1.n();
        while (tmp0_iterator_8.o()) {
          var element_8 = tmp0_iterator_8.p();
          // Inline function 'com.seekzone.app.engine.BotAiEngine.chooseBotTarget.<anonymous>' call
          if (element_8.wc_1.equals(PlayerRole_SARDINE_HIDER_getInstance())) {
            tmp$ret$27 = element_8;
            break $l$block_10;
          }
        }
        tmp$ret$27 = null;
      }
      var hider = tmp$ret$27;
      if (!(hider == null) ? !(hider.dd_1 === 0.0) : false)
        return new LatLon(hider.dd_1, hider.ed_1);
    }
    var existing = $this.hg_1.f2(bot.pc_1);
    if ((existing == null ? true : GeoMath_instance.ye(bot.yc_1, bot.zc_1, existing.jf_1, existing.kf_1) < 12.0) ? true : GeoMath_instance.ye(existing.jf_1, existing.kf_1, zoneCenter.jf_1, zoneCenter.kf_1) > safeRadius) {
      var nextWp = GeoMath_instance.ig(zoneCenter.jf_1, zoneCenter.kf_1, safeRadius);
      // Inline function 'kotlin.collections.set' call
      var this_2 = $this.hg_1;
      var key = bot.pc_1;
      this_2.x1(key, nextWp);
      return nextWp;
    }
    return existing;
  }
  function isValidBotPrey($this, hunter, candidate, mode) {
    switch (mode.v5_1) {
      case 6:
        return hunter.wc_1.equals(PlayerRole_BOMB_CARRIER_getInstance());
      case 7:
        return candidate.wc_1.equals(PlayerRole_MR_X_getInstance());
      case 2:
        return candidate.wc_1.equals(PlayerRole_SURVIVOR_getInstance());
      case 9:
        return !candidate.wc_1.equals(PlayerRole_MURDERER_getInstance());
      default:
        return !candidate.wc_1.gg();
    }
  }
  function maybeUseBotAbilities($this, bot, state, now, onIntent) {
    var cfg = state.n8_1;
    if (cfg.ha_1.equals(GameMode_FREEZE_TAG_getInstance()) ? bot.wc_1.equals(PlayerRole_HIDER_getInstance()) : false) {
      var tmp$ret$1;
      $l$block: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var tmp0_iterator = state.n9_1.n();
        while (tmp0_iterator.o()) {
          var element = tmp0_iterator.p();
          // Inline function 'com.seekzone.app.engine.BotAiEngine.maybeUseBotAbilities.<anonymous>' call
          if (((element.nd_1 ? !element.vc_1 : false) ? element.od_1 : false) ? GeoMath_instance.ye(bot.yc_1, bot.zc_1, element.yc_1, element.zc_1) <= cfg.fb_1 + 4.0 : false) {
            tmp$ret$1 = element;
            break $l$block;
          }
        }
        tmp$ret$1 = null;
      }
      var frozen = tmp$ret$1;
      if (!(frozen == null)) {
        onIntent(new PlayerIntent(VOID, bot.pc_1, bot.qc_1, VOID, VOID, 'THAW', VOID, VOID, VOID, frozen.pc_1));
        return Unit_instance;
      }
    }
    if (cfg.ha_1.equals(GameMode_MURDER_MYSTERY_getInstance()) ? bot.wc_1.equals(PlayerRole_INNOCENT_getInstance()) ? true : bot.wc_1.equals(PlayerRole_SHERIFF_getInstance()) : false) {
      var tmp$ret$3;
      $l$block_0: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var tmp0_iterator_0 = state.r9_1.n();
        while (tmp0_iterator_0.o()) {
          var element_0 = tmp0_iterator_0.p();
          // Inline function 'com.seekzone.app.engine.BotAiEngine.maybeUseBotAbilities.<anonymous>' call
          if (!element_0.bg_1.t(bot.pc_1) ? GeoMath_instance.ye(bot.yc_1, bot.zc_1, element_0.zf_1, element_0.ag_1) <= 18.0 : false) {
            tmp$ret$3 = element_0;
            break $l$block_0;
          }
        }
        tmp$ret$3 = null;
      }
      var nearTask = tmp$ret$3;
      if (!(nearTask == null)) {
        onIntent(new PlayerIntent(VOID, bot.pc_1, bot.qc_1, VOID, VOID, 'TASK', VOID, VOID, VOID, nearTask.xf_1));
      }
    }
    if (bot.wc_1.gg() ? true : cfg.ha_1.equals(GameMode_SARDINES_getInstance())) {
      var tmp$ret$5;
      $l$block_1: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var tmp0_iterator_1 = state.n9_1.n();
        while (tmp0_iterator_1.o()) {
          var element_1 = tmp0_iterator_1.p();
          // Inline function 'com.seekzone.app.engine.BotAiEngine.maybeUseBotAbilities.<anonymous>' call
          if (((((element_1.nd_1 ? !element_1.vc_1 : false) ? !(element_1.pc_1 === bot.pc_1) : false) ? !element_1.od_1 : false) ? GeoMath_instance.ye(bot.yc_1, bot.zc_1, element_1.yc_1, element_1.zc_1) <= cfg.fb_1 : false) ? isValidBotPrey($this, bot, element_1, cfg.ha_1) ? true : cfg.ha_1.equals(GameMode_SARDINES_getInstance()) ? element_1.wc_1.equals(PlayerRole_SARDINE_HIDER_getInstance()) : false : false) {
            tmp$ret$5 = element_1;
            break $l$block_1;
          }
        }
        tmp$ret$5 = null;
      }
      var closeTarget = tmp$ret$5;
      if (!(closeTarget == null) ? Default_getInstance().h5(100) < 40 : false) {
        onIntent(new PlayerIntent(VOID, bot.pc_1, bot.qc_1, VOID, VOID, 'TAG', VOID, VOID, VOID, closeTarget.pc_1, closeTarget.sc_1));
      }
    }
    var tmp;
    if (cfg.tb_1 ? Default_getInstance().h5(100) < 3 : false) {
      // Inline function 'kotlin.collections.isNotEmpty' call
      tmp = !cfg.cc_1.v();
    } else {
      tmp = false;
    }
    if (tmp) {
      var tmp$ret$8;
      $l$block_2: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var tmp_0;
        if (bot.wc_1.gg()) {
          tmp_0 = listOf([TacticalItemType_PING_getInstance(), TacticalItemType_SCANNER_getInstance(), TacticalItemType_TRACKER_getInstance(), TacticalItemType_PROXIMITY_ALARM_getInstance()]);
        } else {
          tmp_0 = listOf([TacticalItemType_DECOY_getInstance(), TacticalItemType_SMOKE_BOMB_getInstance(), TacticalItemType_CAMOUFLAGE_getInstance(), TacticalItemType_FREEZE_getInstance()]);
        }
        var tmp0_iterator_2 = tmp_0.n();
        while (tmp0_iterator_2.o()) {
          var element_2 = tmp0_iterator_2.p();
          // Inline function 'com.seekzone.app.engine.BotAiEngine.maybeUseBotAbilities.<anonymous>' call
          var tmp_1;
          if (cfg.cc_1.t(element_2) ? bot.id_1 >= element_2.ng_1 : false) {
            var tmp0_elvis_lhs = bot.ie_1.f2(element_2.u5_1);
            tmp_1 = (tmp0_elvis_lhs == null ? new Long(0, 0) : tmp0_elvis_lhs).j5(now) <= 0;
          } else {
            tmp_1 = false;
          }
          if (tmp_1) {
            tmp$ret$8 = element_2;
            break $l$block_2;
          }
        }
        tmp$ret$8 = null;
      }
      var candidateItem = tmp$ret$8;
      if (!(candidateItem == null)) {
        var tmp0_playerId = bot.pc_1;
        var tmp1_playerName = bot.qc_1;
        var tmp2_lat = bot.yc_1;
        var tmp3_lon = bot.zc_1;
        onIntent(new PlayerIntent(VOID, tmp0_playerId, tmp1_playerName, VOID, VOID, 'USE_ITEM', tmp2_lat, tmp3_lon, VOID, VOID, VOID, candidateItem));
      }
    }
  }
  function BotAiEngine() {
    var tmp = this;
    // Inline function 'kotlin.collections.mutableMapOf' call
    tmp.hg_1 = LinkedHashMap_init_$Create$();
  }
  protoOf(BotAiEngine).tg = function (state, now, onIntent) {
    if (!state.o8_1.equals(MatchPhase_HIDING_getInstance()) ? !state.o8_1.equals(MatchPhase_ACTIVE_getInstance()) : false)
      return Unit_instance;
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var this_0 = state.n9_1;
    var destination = ArrayList_init_$Create$();
    var tmp0_iterator = this_0.n();
    while (tmp0_iterator.o()) {
      var element = tmp0_iterator.p();
      // Inline function 'com.seekzone.app.engine.BotAiEngine.tickBots.<anonymous>' call
      if ((element.uc_1 ? element.nd_1 : false) ? !element.vc_1 : false) {
        destination.k(element);
      }
    }
    var bots = destination;
    var tmp0_iterator_0 = bots.n();
    $l$loop_0: while (tmp0_iterator_0.o()) {
      var bot = tmp0_iterator_0.p();
      if (bot.od_1)
        continue $l$loop_0;
      var tmp$ret$4;
      $l$block: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var tmp0_iterator_1 = state.x9_1.n();
        while (tmp0_iterator_1.o()) {
          var element_0 = tmp0_iterator_1.p();
          // Inline function 'com.seekzone.app.engine.BotAiEngine.tickBots.<anonymous>' call
          if (element_0.xg_1 === bot.pc_1) {
            tmp$ret$4 = element_0;
            break $l$block;
          }
        }
        tmp$ret$4 = null;
      }
      var pendingDispute = tmp$ret$4;
      if (!(pendingDispute == null) ? now.f6(pendingDispute.zg_1).j5(new Long(2500, 0)) > 0 : false) {
        onIntent(new PlayerIntent(VOID, bot.pc_1, bot.qc_1, VOID, VOID, 'DISPUTE_RESPOND', VOID, VOID, VOID, pendingDispute.ug_1, VOID, VOID, VOID, true));
      }
      if (bot.yd_1.j5(now) > 0)
        continue $l$loop_0;
      var speedMps;
      switch (bot.wc_1.v5_1) {
        case 1:
        case 3:
        case 2:
        case 9:
          speedMps = 1.7;
          break;
        case 12:
        case 7:
          speedMps = 1.55;
          break;
        default:
          speedMps = 1.35;
          break;
      }
      var target = chooseBotTarget(this, bot, state, now);
      var next = GeoMath_instance.bh(bot.yc_1, bot.zc_1, target.jf_1, target.kf_1, speedMps);
      var bearing = GeoMath_instance.ze(bot.yc_1, bot.zc_1, next.jf_1, next.kf_1);
      onIntent(new PlayerIntent(VOID, bot.pc_1, bot.qc_1, VOID, VOID, 'LOCATION', next.jf_1, next.kf_1, bearing));
      if (state.o8_1.equals(MatchPhase_ACTIVE_getInstance())) {
        maybeUseBotAbilities(this, bot, state, now, onIntent);
      }
    }
  };
  function triggerPingWave($this, cur, now, nextIntervalMs) {
    var cfg = cur.n8_1;
    // Inline function 'kotlin.collections.map' call
    var this_0 = cur.n9_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var tmp0_iterator = this_0.n();
    while (tmp0_iterator.o()) {
      var item = tmp0_iterator.p();
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'com.seekzone.app.engine.GameEngine.triggerPingWave.<anonymous>' call
        if (!item.nd_1 ? true : item.vc_1) {
          tmp$ret$0 = item;
          break $l$block_0;
        }
        if (cfg.pb_1.equals(PingTargetFilter_ONLY_HIDERS_getInstance()) ? item.wc_1.gg() : false) {
          tmp$ret$0 = item;
          break $l$block_0;
        }
        var isHidden = item.qd_1.j5(now) > 0;
        var tmp$ret$1;
        $l$block_2: {
          // Inline function 'kotlin.collections.any' call
          var this_1 = cur.o9_1;
          var tmp;
          if (isInterface(this_1, Collection)) {
            tmp = this_1.v();
          } else {
            tmp = false;
          }
          if (tmp) {
            tmp$ret$1 = false;
            break $l$block_2;
          }
          var tmp0_iterator_0 = this_1.n();
          while (tmp0_iterator_0.o()) {
            var element = tmp0_iterator_0.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.triggerPingWave.<anonymous>.<anonymous>' call
            if ((element.oe_1.equals(TacticalItemType_SMOKE_BOMB_getInstance()) ? element.ve_1.j5(now) > 0 : false) ? GeoMath_instance.ye(item.yc_1, item.zc_1, element.re_1, element.se_1) <= element.te_1 : false) {
              tmp$ret$1 = true;
              break $l$block_2;
            }
          }
          tmp$ret$1 = false;
        }
        var hasSmoke = tmp$ret$1;
        var tmp_0;
        if (isHidden) {
          tmp_0 = item;
        } else {
          var tmp_1;
          if (hasSmoke) {
            // Inline function 'kotlin.math.max' call
            var a = cfg.ob_1;
            tmp_1 = Math.max(a, 160.0);
          } else {
            tmp_1 = cfg.ob_1;
          }
          var radius = tmp_1;
          var circle = GeoMath_instance.ch(item.yc_1, item.zc_1, radius);
          tmp_0 = item.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, item.yc_1, item.zc_1, circle.jf_1, circle.kf_1, radius, now);
        }
        tmp$ret$0 = tmp_0;
      }
      destination.k(tmp$ret$0);
    }
    var updatedPlayers = destination;
    var tmp0_nextPingAt = now.f5(nextIntervalMs);
    return cur.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp0_nextPingAt, now, VOID, VOID, updatedPlayers);
  }
  function handleSelfCaught($this, intent, now) {
    if (!$this.fh_1.o8_1.equals(MatchPhase_ACTIVE_getInstance()) ? !$this.fh_1.o8_1.equals(MatchPhase_HIDING_getInstance()) : false)
      return Unit_instance;
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var tmp0_iterator = $this.fh_1.n9_1.n();
      while (tmp0_iterator.o()) {
        var element = tmp0_iterator.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.handleSelfCaught.<anonymous>' call
        if ((element.pc_1 === intent.uh_1 ? element.nd_1 : false) ? !element.vc_1 : false) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    var tmp0_elvis_lhs = tmp$ret$1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var me = tmp;
    var offset = coerceAtLeast_0(now.f6($this.fh_1.q8_1), new Long(0, 0));
    var tmp$ret$5;
    $l$block_1: {
      // Inline function 'kotlin.collections.minByOrNull' call
      // Inline function 'kotlin.collections.filter' call
      // Inline function 'kotlin.collections.filterTo' call
      var this_0 = $this.fh_1.n9_1;
      var destination = ArrayList_init_$Create$();
      var tmp0_iterator_0 = this_0.n();
      while (tmp0_iterator_0.o()) {
        var element_0 = tmp0_iterator_0.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.handleSelfCaught.<anonymous>' call
        if (((element_0.nd_1 ? !element_0.vc_1 : false) ? !(element_0.pc_1 === me.pc_1) : false) ? element_0.wc_1.gg() : false) {
          destination.k(element_0);
        }
      }
      var iterator = destination.n();
      if (!iterator.o()) {
        tmp$ret$5 = null;
        break $l$block_1;
      }
      var minElem = iterator.p();
      if (!iterator.o()) {
        tmp$ret$5 = minElem;
        break $l$block_1;
      }
      // Inline function 'com.seekzone.app.engine.GameEngine.handleSelfCaught.<anonymous>' call
      var it = minElem;
      var minValue = GeoMath_instance.ye(me.yc_1, me.zc_1, it.yc_1, it.zc_1);
      do {
        var e = iterator.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.handleSelfCaught.<anonymous>' call
        var v = GeoMath_instance.ye(me.yc_1, me.zc_1, e.yc_1, e.zc_1);
        if (compareTo(minValue, v) > 0) {
          minElem = e;
          minValue = v;
        }
      }
       while (iterator.o());
      tmp$ret$5 = minElem;
    }
    var nearestSeeker = tmp$ret$5;
    // Inline function 'kotlin.collections.map' call
    var this_1 = $this.fh_1.n9_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var tmp0_iterator_1 = this_1.n();
    while (tmp0_iterator_1.o()) {
      var item = tmp0_iterator_1.p();
      // Inline function 'com.seekzone.app.engine.GameEngine.handleSelfCaught.<anonymous>' call
      var tmp_0;
      if (item.pc_1 === me.pc_1) {
        var tmp0_role = PlayerRole_ELIMINATED_getInstance();
        tmp_0 = item.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp0_role, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, false, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, now, offset);
      } else if (!(nearestSeeker == null) ? item.pc_1 === nearestSeeker.pc_1 : false) {
        var tmp1_tagsCount = item.jd_1 + 1 | 0;
        var tmp2_credits = item.id_1 + $this.fh_1.n8_1.xb_1 | 0;
        var tmp3_score = item.kd_1 + 320 | 0;
        tmp_0 = item.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp2_credits, tmp1_tagsCount, tmp3_score);
      } else {
        tmp_0 = item;
      }
      var tmp$ret$8 = tmp_0;
      destination_0.k(tmp$ret$8);
    }
    var updatedPlayers = destination_0;
    var tmp2_elvis_lhs = nearestSeeker == null ? null : nearestSeeker.qc_1;
    var catcherName = tmp2_elvis_lhs == null ? 'Seekers' : tmp2_elvis_lhs;
    $this.hh_1.k(new MatchEvent(offset, 'TAG', catcherName, me.qc_1, me.yc_1, me.zc_1, 0.0, me.qc_1 + ' has been caught!'));
    var tmp_1 = $this;
    var tmp_2 = $this.fh_1;
    var tmp_3 = pushAlert($this, $this.fh_1.aa_1, 'Player Caught', me.qc_1 + ' has been caught!', true, now);
    // Inline function 'kotlin.Long.plus' call
    var tmp$ret$11 = $this.fh_1.ea_1.f5(toLong(1));
    tmp_1.fh_1 = tmp_2.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, updatedPlayers, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_3, VOID, VOID, VOID, tmp$ret$11);
    $this.fh_1 = evaluateWinConditions($this, $this.fh_1, now);
  }
  function recordTrackSample($this, st, now) {
    $this.kh_1 = now;
    var offset = coerceAtLeast_0(now.f6(st.q8_1), new Long(0, 0));
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var this_0 = st.n9_1;
    var destination = ArrayList_init_$Create$();
    var tmp0_iterator = this_0.n();
    while (tmp0_iterator.o()) {
      var element = tmp0_iterator.p();
      // Inline function 'com.seekzone.app.engine.GameEngine.recordTrackSample.<anonymous>' call
      if (!element.vc_1) {
        destination.k(element);
      }
    }
    var tmp0_iterator_0 = destination.n();
    while (tmp0_iterator_0.o()) {
      var element_0 = tmp0_iterator_0.p();
      // Inline function 'com.seekzone.app.engine.GameEngine.recordTrackSample.<anonymous>' call
      $this.gh_1.k(new TrackSample(offset, element_0.pc_1, element_0.yc_1, element_0.zc_1, element_0.wc_1, element_0.nd_1, element_0.od_1));
    }
  }
  function handleLocation($this, intent, now) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var tmp0_iterator = $this.fh_1.n9_1.n();
      while (tmp0_iterator.o()) {
        var element = tmp0_iterator.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.handleLocation.<anonymous>' call
        if (element.pc_1 === intent.uh_1) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    var tmp0_elvis_lhs = tmp$ret$1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var current = tmp;
    var tmp_0;
    if (!(current.yc_1 === 0.0) ? $this.fh_1.o8_1.equals(MatchPhase_ACTIVE_getInstance()) : false) {
      tmp_0 = coerceAtMost(GeoMath_instance.ye(current.yc_1, current.zc_1, intent.zh_1, intent.ai_1), 60.0);
    } else {
      tmp_0 = 0.0;
    }
    var stepDist = tmp_0;
    var closest = current.md_1;
    if (!current.wc_1.gg() ? $this.fh_1.o8_1.equals(MatchPhase_ACTIVE_getInstance()) : false) {
      var tmp$ret$5;
      $l$block_0: {
        // Inline function 'kotlin.collections.minOfOrNull' call
        // Inline function 'kotlin.collections.filter' call
        // Inline function 'kotlin.collections.filterTo' call
        var this_0 = $this.fh_1.n9_1;
        var destination = ArrayList_init_$Create$();
        var tmp0_iterator_0 = this_0.n();
        while (tmp0_iterator_0.o()) {
          var element_0 = tmp0_iterator_0.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.handleLocation.<anonymous>' call
          if ((element_0.nd_1 ? !element_0.vc_1 : false) ? element_0.wc_1.gg() : false) {
            destination.k(element_0);
          }
        }
        var iterator = destination.n();
        if (!iterator.o()) {
          tmp$ret$5 = null;
          break $l$block_0;
        }
        // Inline function 'com.seekzone.app.engine.GameEngine.handleLocation.<anonymous>' call
        var it = iterator.p();
        var minValue = GeoMath_instance.ye(intent.zh_1, intent.ai_1, it.yc_1, it.zc_1);
        while (iterator.o()) {
          // Inline function 'com.seekzone.app.engine.GameEngine.handleLocation.<anonymous>' call
          var it_0 = iterator.p();
          var v = GeoMath_instance.ye(intent.zh_1, intent.ai_1, it_0.yc_1, it_0.zc_1);
          // Inline function 'kotlin.comparisons.minOf' call
          var a = minValue;
          minValue = Math.min(a, v);
        }
        tmp$ret$5 = minValue;
      }
      var minHunterDist = tmp$ret$5;
      if (!(minHunterDist == null) ? minHunterDist < closest : false)
        closest = minHunterDist;
    }
    // Inline function 'kotlin.collections.map' call
    var this_1 = $this.fh_1.n9_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var tmp0_iterator_1 = this_1.n();
    while (tmp0_iterator_1.o()) {
      var item = tmp0_iterator_1.p();
      // Inline function 'com.seekzone.app.engine.GameEngine.handleLocation.<anonymous>' call
      var tmp_1;
      if (item.pc_1 === intent.uh_1) {
        var livePing = (!$this.fh_1.n8_1.gb_1 ? !$this.fh_1.n8_1.ha_1.equals(GameMode_MR_X_HUNT_getInstance()) : false) ? true : $this.fh_1.n8_1.ha_1.equals(GameMode_MR_X_HUNT_getInstance()) ? item.wc_1.equals(PlayerRole_DETECTIVE_getInstance()) : false;
        var tmp0_lat = intent.zh_1;
        var tmp1_lon = intent.ai_1;
        var tmp2_bearing = intent.bi_1;
        var tmp3_distanceWalkedMeters = item.ld_1 + stepDist;
        var tmp4_closestCallMeters = closest;
        var tmp5_lastPingLat = livePing ? intent.zh_1 : item.bd_1;
        var tmp6_lastPingLon = livePing ? intent.ai_1 : item.cd_1;
        tmp_1 = item.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp0_lat, tmp1_lon, tmp2_bearing, tmp5_lastPingLat, tmp6_lastPingLon, VOID, VOID, VOID, VOID, now, VOID, VOID, VOID, tmp3_distanceWalkedMeters, tmp4_closestCallMeters);
      } else {
        tmp_1 = item;
      }
      var tmp$ret$9 = tmp_1;
      destination_0.k(tmp$ret$9);
    }
    var updated = destination_0;
    $this.fh_1 = $this.fh_1.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, updated);
  }
  function handleManualOrPinTag($this, intent, now) {
    if (!$this.fh_1.o8_1.equals(MatchPhase_ACTIVE_getInstance()))
      return Unit_instance;
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var tmp0_iterator = $this.fh_1.n9_1.n();
      while (tmp0_iterator.o()) {
        var element = tmp0_iterator.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.handleManualOrPinTag.<anonymous>' call
        if (((element.pc_1 === intent.uh_1 ? element.nd_1 : false) ? !element.vc_1 : false) ? !element.od_1 : false) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    var tmp0_elvis_lhs = tmp$ret$1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var seeker = tmp;
    if (seeker.yd_1.j5(now) > 0) {
      $this.fh_1 = $this.fh_1.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, pushAlert($this, $this.fh_1.aa_1, 'Frozen!', 'You are frozen and cannot tag right now.', true, now));
      return Unit_instance;
    }
    var tmp_0;
    if (!(intent.ci_1 == null)) {
      var tmp$ret$3;
      $l$block_0: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var tmp0_iterator_0 = $this.fh_1.n9_1.n();
        while (tmp0_iterator_0.o()) {
          var element_0 = tmp0_iterator_0.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.handleManualOrPinTag.<anonymous>' call
          if ((element_0.pc_1 === intent.ci_1 ? element_0.nd_1 : false) ? !element_0.vc_1 : false) {
            tmp$ret$3 = element_0;
            break $l$block_0;
          }
        }
        tmp$ret$3 = null;
      }
      tmp_0 = tmp$ret$3;
    } else {
      var tmp$ret$7;
      $l$block_2: {
        // Inline function 'kotlin.collections.minByOrNull' call
        // Inline function 'kotlin.collections.filter' call
        // Inline function 'kotlin.collections.filterTo' call
        var this_0 = $this.fh_1.n9_1;
        var destination = ArrayList_init_$Create$();
        var tmp0_iterator_1 = this_0.n();
        while (tmp0_iterator_1.o()) {
          var element_1 = tmp0_iterator_1.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.handleManualOrPinTag.<anonymous>' call
          if (((element_1.nd_1 ? !element_1.vc_1 : false) ? !(element_1.pc_1 === seeker.pc_1) : false) ? canTagTarget($this, seeker, element_1, $this.fh_1.n8_1.ha_1) : false) {
            destination.k(element_1);
          }
        }
        var iterator = destination.n();
        if (!iterator.o()) {
          tmp$ret$7 = null;
          break $l$block_2;
        }
        var minElem = iterator.p();
        if (!iterator.o()) {
          tmp$ret$7 = minElem;
          break $l$block_2;
        }
        // Inline function 'com.seekzone.app.engine.GameEngine.handleManualOrPinTag.<anonymous>' call
        var it = minElem;
        var minValue = GeoMath_instance.ye(seeker.yc_1, seeker.zc_1, it.yc_1, it.zc_1);
        do {
          var e = iterator.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.handleManualOrPinTag.<anonymous>' call
          var v = GeoMath_instance.ye(seeker.yc_1, seeker.zc_1, e.yc_1, e.zc_1);
          if (compareTo(minValue, v) > 0) {
            minElem = e;
            minValue = v;
          }
        }
         while (iterator.o());
        tmp$ret$7 = minElem;
      }
      tmp_0 = tmp$ret$7;
    }
    var tmp1_elvis_lhs = tmp_0;
    var tmp_1;
    if (tmp1_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp_1 = tmp1_elvis_lhs;
    }
    var target = tmp_1;
    var dist = GeoMath_instance.ye(seeker.yc_1, seeker.zc_1, target.yc_1, target.zc_1);
    if (dist > $this.fh_1.n8_1.fb_1 + 6.0) {
      $this.fh_1 = $this.fh_1.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, pushAlert($this, $this.fh_1.aa_1, 'Too Far', 'Move within tag distance to tag ' + target.qc_1 + '.', false, now));
      return Unit_instance;
    }
    if ($this.fh_1.n8_1.bb_1.equals(TaggingMethod_PIN_getInstance()) ? !target.uc_1 : false) {
      if (!(intent.di_1 === target.sc_1)) {
        $this.fh_1 = $this.fh_1.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, pushAlert($this, $this.fh_1.aa_1, 'Wrong PIN', 'Incorrect 4-digit Tag PIN for ' + target.qc_1 + '.', true, now));
        return Unit_instance;
      }
    }
    if (target.rd_1.j5(now) > 0) {
      var tmp_2 = $this;
      var tmp_3 = $this.fh_1;
      // Inline function 'kotlin.collections.map' call
      var this_1 = $this.fh_1.n9_1;
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
      var tmp0_iterator_2 = this_1.n();
      while (tmp0_iterator_2.o()) {
        var item = tmp0_iterator_2.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.handleManualOrPinTag.<anonymous>' call
        var tmp$ret$10 = item.pc_1 === target.pc_1 ? item.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, new Long(0, 0)) : item;
        destination_0.k(tmp$ret$10);
      }
      var tmp_4 = destination_0;
      var tmp_5 = pushAlert($this, $this.fh_1.aa_1, 'Shield Broken!', target.qc_1 + "'s Zone Shield absorbed the tag!", true, now);
      // Inline function 'kotlin.Long.plus' call
      var tmp$ret$13 = $this.fh_1.ea_1.f5(toLong(1));
      tmp_2.fh_1 = tmp_3.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_4, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_5, VOID, VOID, VOID, tmp$ret$13);
      return Unit_instance;
    }
    $this.fh_1 = applyTagEffect($this, $this.fh_1, seeker, target, now, 'TAG');
  }
  function handleDisputeResponse($this, intent, now) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var tmp0_iterator = $this.fh_1.x9_1.n();
      while (tmp0_iterator.o()) {
        var element = tmp0_iterator.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.handleDisputeResponse.<anonymous>' call
        if (element.ug_1 === intent.ci_1) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    var tmp0_elvis_lhs = tmp$ret$1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var dispute = tmp;
    // Inline function 'kotlin.collections.filterNot' call
    // Inline function 'kotlin.collections.filterNotTo' call
    var this_0 = $this.fh_1.x9_1;
    var destination = ArrayList_init_$Create$();
    var tmp0_iterator_0 = this_0.n();
    while (tmp0_iterator_0.o()) {
      var element_0 = tmp0_iterator_0.p();
      // Inline function 'com.seekzone.app.engine.GameEngine.handleDisputeResponse.<anonymous>' call
      if (!(element_0.ug_1 === dispute.ug_1)) {
        destination.k(element_0);
      }
    }
    var remaining = destination;
    var tmp$ret$6;
    $l$block_0: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var tmp0_iterator_1 = $this.fh_1.n9_1.n();
      while (tmp0_iterator_1.o()) {
        var element_1 = tmp0_iterator_1.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.handleDisputeResponse.<anonymous>' call
        if (element_1.pc_1 === dispute.vg_1) {
          tmp$ret$6 = element_1;
          break $l$block_0;
        }
      }
      tmp$ret$6 = null;
    }
    var seeker = tmp$ret$6;
    var tmp$ret$8;
    $l$block_1: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var tmp0_iterator_2 = $this.fh_1.n9_1.n();
      while (tmp0_iterator_2.o()) {
        var element_2 = tmp0_iterator_2.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.handleDisputeResponse.<anonymous>' call
        if (element_2.pc_1 === dispute.xg_1) {
          tmp$ret$8 = element_2;
          break $l$block_1;
        }
      }
      tmp$ret$8 = null;
    }
    var hider = tmp$ret$8;
    if ((intent.gi_1 ? !(seeker == null) : false) ? !(hider == null) : false) {
      $this.fh_1 = applyTagEffect($this, $this.fh_1.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, remaining), seeker, hider, now, 'AUTO_TAG');
    } else {
      // Inline function 'kotlin.collections.set' call
      var this_1 = $this.jh_1;
      var key = dispute.vg_1 + '_' + dispute.xg_1;
      var value = now.f5(new Long(12000, 0));
      this_1.x1(key, value);
      var tmp_0 = $this;
      var tmp_1 = $this.fh_1;
      var tmp_2 = pushAlert($this, $this.fh_1.aa_1, 'Tag Disputed', dispute.yg_1 + ' marked the auto-tag as a mistake (12s grace).', false, now);
      // Inline function 'kotlin.Long.plus' call
      var tmp$ret$9 = $this.fh_1.ea_1.f5(toLong(1));
      tmp_0.fh_1 = tmp_1.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, remaining, VOID, VOID, tmp_2, VOID, VOID, VOID, tmp$ret$9);
    }
  }
  function applyTagEffect($this, cur, seeker, target, now, tagKind) {
    var offset = now.f6(cur.q8_1);
    var next = cur;
    var msg = seeker.qc_1 + ' tagged ' + target.qc_1 + '!';
    var tagCreditBonus = cur.n8_1.tb_1 ? cur.n8_1.xb_1 : 0;
    var tmp;
    switch (cur.n8_1.ha_1.v5_1) {
      case 2:
        msg = target.qc_1 + ' was infected by ' + seeker.qc_1 + '!';
        // Inline function 'kotlin.collections.map' call

        var this_0 = cur.n9_1;
        // Inline function 'kotlin.collections.mapTo' call

        var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
        var tmp0_iterator = this_0.n();
        while (tmp0_iterator.o()) {
          var item = tmp0_iterator.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.applyTagEffect.<anonymous>' call
          var tmp0_subject = item.pc_1;
          var tmp_0;
          if (tmp0_subject === target.pc_1) {
            tmp_0 = item.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, PlayerRole_ZOMBIE_getInstance(), VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, null, new Long(0, 0));
          } else if (tmp0_subject === seeker.pc_1) {
            var tmp1_tagsCount = item.jd_1 + 1 | 0;
            var tmp2_score = item.kd_1 + 100 | 0;
            var tmp3_credits = item.id_1 + tagCreditBonus | 0;
            tmp_0 = item.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp3_credits, tmp1_tagsCount, tmp2_score);
          } else {
            tmp_0 = item;
          }
          var tmp$ret$0 = tmp_0;
          destination.k(tmp$ret$0);
        }

        tmp = destination;
        break;
      case 5:
        msg = target.qc_1 + ' is FROZEN! Teammates can thaw them.';
        // Inline function 'kotlin.collections.map' call

        var this_1 = cur.n9_1;
        // Inline function 'kotlin.collections.mapTo' call

        var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
        var tmp0_iterator_0 = this_1.n();
        while (tmp0_iterator_0.o()) {
          var item_0 = tmp0_iterator_0.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.applyTagEffect.<anonymous>' call
          var tmp0_subject_0 = item_0.pc_1;
          var tmp_1;
          if (tmp0_subject_0 === target.pc_1) {
            var tmp1_lastPingLat = item_0.yc_1;
            var tmp2_lastPingLon = item_0.zc_1;
            var tmp3_pingCircleLat = item_0.yc_1;
            var tmp4_pingCircleLon = item_0.zc_1;
            tmp_1 = item_0.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp1_lastPingLat, tmp2_lastPingLon, tmp3_pingCircleLat, tmp4_pingCircleLon, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, true, now, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, null, new Long(0, 0));
          } else if (tmp0_subject_0 === seeker.pc_1) {
            var tmp5_tagsCount = item_0.jd_1 + 1 | 0;
            var tmp6_score = item_0.kd_1 + 100 | 0;
            var tmp7_credits = item_0.id_1 + tagCreditBonus | 0;
            tmp_1 = item_0.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp7_credits, tmp5_tagsCount, tmp6_score);
          } else {
            tmp_1 = item_0;
          }
          var tmp$ret$3 = tmp_1;
          destination_0.k(tmp$ret$3);
        }

        tmp = destination_0;
        break;
      case 6:
        msg = seeker.qc_1 + ' passed the BOMB to ' + target.qc_1 + '!';
        // Inline function 'kotlin.collections.map' call

        var this_2 = cur.n9_1;
        // Inline function 'kotlin.collections.mapTo' call

        var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
        var tmp0_iterator_1 = this_2.n();
        while (tmp0_iterator_1.o()) {
          var item_1 = tmp0_iterator_1.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.applyTagEffect.<anonymous>' call
          var tmp0_subject_1 = item_1.pc_1;
          var tmp_2;
          if (tmp0_subject_1 === seeker.pc_1) {
            var tmp1_role = PlayerRole_SURVIVOR_getInstance();
            var tmp2_tagsCount = item_1.jd_1 + 1 | 0;
            var tmp3_score = item_1.kd_1 + 80 | 0;
            var tmp4_credits = item_1.id_1 + tagCreditBonus | 0;
            tmp_2 = item_1.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp1_role, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp4_credits, tmp2_tagsCount, tmp3_score);
          } else if (tmp0_subject_1 === target.pc_1) {
            tmp_2 = item_1.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, PlayerRole_BOMB_CARRIER_getInstance(), VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, null, new Long(0, 0));
          } else {
            tmp_2 = item_1;
          }
          var tmp$ret$6 = tmp_2;
          destination_1.k(tmp$ret$6);
        }

        tmp = destination_1;
        break;
      case 4:
        msg = seeker.qc_1 + ' eliminated target ' + target.qc_1 + ' & inherited next mark!';
        var inheritedTarget = target.fe_1;
        // Inline function 'kotlin.collections.map' call

        var this_3 = cur.n9_1;
        // Inline function 'kotlin.collections.mapTo' call

        var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
        var tmp0_iterator_2 = this_3.n();
        while (tmp0_iterator_2.o()) {
          var item_2 = tmp0_iterator_2.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.applyTagEffect.<anonymous>' call
          var tmp0_subject_2 = item_2.pc_1;
          var tmp_3;
          if (tmp0_subject_2 === target.pc_1) {
            var tmp1_role_0 = PlayerRole_ELIMINATED_getInstance();
            tmp_3 = item_2.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp1_role_0, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, false, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, null, VOID, now, offset);
          } else if (tmp0_subject_2 === seeker.pc_1) {
            var tmp2_tagsCount_0 = item_2.jd_1 + 1 | 0;
            var tmp3_score_0 = item_2.kd_1 + 200 | 0;
            var tmp4_credits_0 = item_2.id_1 + tagCreditBonus | 0;
            var tmp5_assassinTargetId = inheritedTarget === seeker.pc_1 ? null : inheritedTarget;
            tmp_3 = item_2.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp4_credits_0, tmp2_tagsCount_0, tmp3_score_0, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp5_assassinTargetId);
          } else {
            tmp_3 = item_2;
          }
          var tmp$ret$9 = tmp_3;
          destination_2.k(tmp$ret$9);
        }

        tmp = destination_2;
        break;
      case 3:
        msg = seeker.qc_1 + ' tagged ' + target.qc_1 + '\u2014flag returned!';
        var droppedFlag = target.ee_1;
        if (!(droppedFlag == null)) {
          var tmp_4 = next;
          // Inline function 'kotlin.collections.map' call
          var this_4 = next.s9_1;
          // Inline function 'kotlin.collections.mapTo' call
          var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_4, 10));
          var tmp0_iterator_3 = this_4.n();
          while (tmp0_iterator_3.o()) {
            var item_3 = tmp0_iterator_3.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyTagEffect.<anonymous>' call
            var tmp_5;
            if (item_3.mf_1 === droppedFlag) {
              var tmp0_currentLat = item_3.nf_1;
              var tmp1_currentLon = item_3.of_1;
              tmp_5 = item_3.ji(VOID, VOID, VOID, tmp0_currentLat, tmp1_currentLon, null);
            } else {
              tmp_5 = item_3;
            }
            var tmp$ret$12 = tmp_5;
            destination_3.k(tmp$ret$12);
          }
          next = tmp_4.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, destination_3);
        }

        // Inline function 'kotlin.collections.map' call

        var this_5 = cur.n9_1;
        // Inline function 'kotlin.collections.mapTo' call

        var destination_4 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_5, 10));
        var tmp0_iterator_4 = this_5.n();
        while (tmp0_iterator_4.o()) {
          var item_4 = tmp0_iterator_4.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.applyTagEffect.<anonymous>' call
          var tmp0_subject_3 = item_4.pc_1;
          var tmp_6;
          if (tmp0_subject_3 === target.pc_1) {
            tmp_6 = item_4.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, null, VOID, VOID, VOID, VOID, null);
          } else if (tmp0_subject_3 === seeker.pc_1) {
            var tmp1_tagsCount_0 = item_4.jd_1 + 1 | 0;
            var tmp2_score_0 = item_4.kd_1 + 75 | 0;
            var tmp3_credits_0 = item_4.id_1 + tagCreditBonus | 0;
            tmp_6 = item_4.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp3_credits_0, tmp1_tagsCount_0, tmp2_score_0);
          } else {
            tmp_6 = item_4;
          }
          var tmp$ret$15 = tmp_6;
          destination_4.k(tmp$ret$15);
        }

        tmp = destination_4;
        break;
      case 8:
        msg = seeker.qc_1 + ' found the hiding spot and joined the Sardines!';
        // Inline function 'kotlin.collections.map' call

        var this_6 = cur.n9_1;
        // Inline function 'kotlin.collections.mapTo' call

        var destination_5 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_6, 10));
        var tmp0_iterator_5 = this_6.n();
        while (tmp0_iterator_5.o()) {
          var item_5 = tmp0_iterator_5.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.applyTagEffect.<anonymous>' call
          var tmp$ret$18 = item_5.pc_1 === seeker.pc_1 ? item_5.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, PlayerRole_SARDINE_FOUND_getInstance(), VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, item_5.kd_1 + 150 | 0) : item_5;
          destination_5.k(tmp$ret$18);
        }

        tmp = destination_5;
        break;
      case 9:
        if (now.j5($this.oh_1) < 0 ? seeker.wc_1.equals(PlayerRole_MURDERER_getInstance()) : false)
          return cur;
        $this.oh_1 = now.f5(new Long(10000, 0));
        msg = target.qc_1 + ' was eliminated!';
        // Inline function 'kotlin.collections.map' call

        var this_7 = cur.n9_1;
        // Inline function 'kotlin.collections.mapTo' call

        var destination_6 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_7, 10));
        var tmp0_iterator_6 = this_7.n();
        while (tmp0_iterator_6.o()) {
          var item_6 = tmp0_iterator_6.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.applyTagEffect.<anonymous>' call
          var tmp0_subject_4 = item_6.pc_1;
          var tmp_7;
          if (tmp0_subject_4 === target.pc_1) {
            var tmp1_role_1 = PlayerRole_ELIMINATED_getInstance();
            tmp_7 = item_6.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp1_role_1, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, false, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, null, VOID, now, offset);
          } else if (tmp0_subject_4 === seeker.pc_1) {
            var tmp2_tagsCount_1 = item_6.jd_1 + 1 | 0;
            var tmp3_score_1 = item_6.kd_1 + 150 | 0;
            var tmp4_credits_1 = item_6.id_1 + tagCreditBonus | 0;
            tmp_7 = item_6.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp4_credits_1, tmp2_tagsCount_1, tmp3_score_1);
          } else {
            tmp_7 = item_6;
          }
          var tmp$ret$21 = tmp_7;
          destination_6.k(tmp$ret$21);
        }

        tmp = destination_6;
        break;
      default:
        // Inline function 'kotlin.collections.map' call

        var this_8 = cur.n9_1;
        // Inline function 'kotlin.collections.mapTo' call

        var destination_7 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_8, 10));
        var tmp0_iterator_7 = this_8.n();
        while (tmp0_iterator_7.o()) {
          var item_7 = tmp0_iterator_7.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.applyTagEffect.<anonymous>' call
          var tmp0_subject_5 = item_7.pc_1;
          var tmp_8;
          if (tmp0_subject_5 === target.pc_1) {
            var tmp1_role_2 = PlayerRole_ELIMINATED_getInstance();
            tmp_8 = item_7.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp1_role_2, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, false, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, null, VOID, now, offset);
          } else if (tmp0_subject_5 === seeker.pc_1) {
            var tmp2_tagsCount_2 = item_7.jd_1 + 1 | 0;
            var tmp3_score_2 = item_7.kd_1 + 150 | 0;
            var tmp4_credits_2 = item_7.id_1 + tagCreditBonus | 0;
            tmp_8 = item_7.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp4_credits_2, tmp2_tagsCount_2, tmp3_score_2);
          } else {
            tmp_8 = item_7;
          }
          var tmp$ret$24 = tmp_8;
          destination_7.k(tmp$ret$24);
        }

        tmp = destination_7;
        break;
    }
    var updatedPlayers = tmp;
    $this.hh_1.k(new MatchEvent(offset, tagKind, seeker.qc_1, target.qc_1, target.yc_1, target.zc_1, 0.0, msg));
    var tmp_9 = next;
    var tmp_10 = pushAlert($this, next.aa_1, 'Tag!', msg, true, now);
    // Inline function 'kotlin.Long.plus' call
    var tmp$ret$27 = next.ea_1.f5(toLong(1));
    return evaluateWinConditions($this, tmp_9.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, updatedPlayers, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_10, VOID, VOID, VOID, tmp$ret$27), now);
  }
  function handleThaw($this, intent, now) {
    if (!$this.fh_1.n8_1.ha_1.equals(GameMode_FREEZE_TAG_getInstance()))
      return Unit_instance;
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var tmp0_iterator = $this.fh_1.n9_1.n();
      while (tmp0_iterator.o()) {
        var element = tmp0_iterator.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.handleThaw.<anonymous>' call
        if ((element.pc_1 === intent.uh_1 ? element.nd_1 : false) ? !element.od_1 : false) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    var tmp0_elvis_lhs = tmp$ret$1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var rescuer = tmp;
    var tmp$ret$3;
    $l$block_0: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var tmp0_iterator_0 = $this.fh_1.n9_1.n();
      while (tmp0_iterator_0.o()) {
        var element_0 = tmp0_iterator_0.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.handleThaw.<anonymous>' call
        if ((element_0.pc_1 === intent.ci_1 ? element_0.nd_1 : false) ? element_0.od_1 : false) {
          tmp$ret$3 = element_0;
          break $l$block_0;
        }
      }
      tmp$ret$3 = null;
    }
    var tmp1_elvis_lhs = tmp$ret$3;
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var frozen = tmp_0;
    if (GeoMath_instance.ye(rescuer.yc_1, rescuer.zc_1, frozen.yc_1, frozen.zc_1) <= $this.fh_1.n8_1.fb_1 + 6.0) {
      var offset = now.f6($this.fh_1.q8_1);
      $this.hh_1.k(new MatchEvent(offset, 'THAW', rescuer.qc_1, frozen.qc_1, frozen.yc_1, frozen.zc_1, 0.0, rescuer.qc_1 + ' thawed ' + frozen.qc_1 + '!'));
      var tmp_1 = $this;
      var tmp_2 = $this.fh_1;
      // Inline function 'kotlin.collections.map' call
      var this_0 = $this.fh_1.n9_1;
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var tmp0_iterator_1 = this_0.n();
      while (tmp0_iterator_1.o()) {
        var item = tmp0_iterator_1.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.handleThaw.<anonymous>' call
        var tmp0_subject = item.pc_1;
        var tmp$ret$4 = tmp0_subject === frozen.pc_1 ? item.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, false) : tmp0_subject === rescuer.pc_1 ? item.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, item.kd_1 + 90 | 0) : item;
        destination.k(tmp$ret$4);
      }
      var tmp_3 = destination;
      var tmp_4 = pushAlert($this, $this.fh_1.aa_1, 'Thawed!', rescuer.qc_1 + ' rescued ' + frozen.qc_1 + '!', false, now);
      // Inline function 'kotlin.Long.plus' call
      var tmp$ret$7 = $this.fh_1.ea_1.f5(toLong(1));
      tmp_1.fh_1 = tmp_2.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_3, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_4, VOID, VOID, VOID, tmp$ret$7);
    }
  }
  function handleMurderTask($this, intent, now) {
    if (!$this.fh_1.n8_1.ha_1.equals(GameMode_MURDER_MYSTERY_getInstance()))
      return Unit_instance;
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var tmp0_iterator = $this.fh_1.n9_1.n();
      while (tmp0_iterator.o()) {
        var element = tmp0_iterator.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.handleMurderTask.<anonymous>' call
        if (element.pc_1 === intent.uh_1 ? element.nd_1 : false) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    var tmp0_elvis_lhs = tmp$ret$1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var player = tmp;
    var tmp$ret$3;
    $l$block_0: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var tmp0_iterator_0 = $this.fh_1.r9_1.n();
      while (tmp0_iterator_0.o()) {
        var element_0 = tmp0_iterator_0.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.handleMurderTask.<anonymous>' call
        if (element_0.xf_1 === intent.ci_1 ? !element_0.bg_1.t(player.pc_1) : false) {
          tmp$ret$3 = element_0;
          break $l$block_0;
        }
      }
      tmp$ret$3 = null;
    }
    var tmp1_elvis_lhs = tmp$ret$3;
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var task = tmp_0;
    if (GeoMath_instance.ye(player.yc_1, player.zc_1, task.zf_1, task.ag_1) > 22.0)
      return Unit_instance;
    var tmp$ret$5;
    $l$block_1: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var tmp0_iterator_1 = $this.fh_1.n9_1.n();
      while (tmp0_iterator_1.o()) {
        var element_1 = tmp0_iterator_1.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.handleMurderTask.<anonymous>' call
        if (((element_1.nd_1 ? !(element_1.pc_1 === player.pc_1) : false) ? !element_1.wc_1.equals(PlayerRole_MURDERER_getInstance()) : false) ? !player.he_1.t(element_1.pc_1) : false) {
          tmp$ret$5 = element_1;
          break $l$block_1;
        }
      }
      tmp$ret$5 = null;
    }
    var innocentSuspect = tmp$ret$5;
    var newClues = !(innocentSuspect == null) ? plus(player.he_1, innocentSuspect.pc_1) : player.he_1;
    var offset = now.f6($this.fh_1.q8_1);
    $this.hh_1.k(new MatchEvent(offset, 'TASK', player.qc_1, innocentSuspect == null ? null : innocentSuspect.qc_1, task.zf_1, task.ag_1, 0.0, player.qc_1 + ' completed ' + task.yf_1));
    var tmp_1 = $this;
    var tmp3_$this = $this.fh_1;
    // Inline function 'kotlin.collections.map' call
    var this_0 = $this.fh_1.r9_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var tmp0_iterator_2 = this_0.n();
    while (tmp0_iterator_2.o()) {
      var item = tmp0_iterator_2.p();
      // Inline function 'com.seekzone.app.engine.GameEngine.handleMurderTask.<anonymous>' call
      var tmp$ret$6 = item.xf_1 === task.xf_1 ? item.ki(VOID, VOID, VOID, VOID, plus(item.bg_1, player.pc_1)) : item;
      destination.k(tmp$ret$6);
    }
    // Inline function 'kotlin.collections.map' call
    var this_1 = $this.fh_1.n9_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var tmp0_iterator_3 = this_1.n();
    while (tmp0_iterator_3.o()) {
      var item_0 = tmp0_iterator_3.p();
      // Inline function 'com.seekzone.app.engine.GameEngine.handleMurderTask.<anonymous>' call
      var tmp_2;
      if (item_0.pc_1 === player.pc_1) {
        var tmp0_tasksCompleted = item_0.ge_1 + 1 | 0;
        var tmp1_score = item_0.kd_1 + 100 | 0;
        tmp_2 = item_0.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp1_score, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp0_tasksCompleted, newClues);
      } else {
        tmp_2 = item_0;
      }
      var tmp$ret$9 = tmp_2;
      destination_0.k(tmp$ret$9);
    }
    var tmp6_alerts = pushAlert($this, $this.fh_1.aa_1, 'Clue Earned!', !(innocentSuspect == null) ? player.qc_1 + ' cleared ' + innocentSuspect.qc_1 + ' as Innocent!' : player.qc_1 + ' completed ' + task.yf_1 + '!', false, now);
    // Inline function 'kotlin.Long.plus' call
    var tmp7_sequence = $this.fh_1.ea_1.f5(toLong(1));
    tmp_1.fh_1 = tmp3_$this.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, destination_0, VOID, VOID, VOID, destination, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp6_alerts, VOID, VOID, VOID, tmp7_sequence);
    $this.fh_1 = evaluateWinConditions($this, $this.fh_1, now);
  }
  function handleMurderAccusation($this, intent, now) {
    if (!$this.fh_1.n8_1.ha_1.equals(GameMode_MURDER_MYSTERY_getInstance()))
      return Unit_instance;
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var tmp0_iterator = $this.fh_1.n9_1.n();
      while (tmp0_iterator.o()) {
        var element = tmp0_iterator.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.handleMurderAccusation.<anonymous>' call
        if (element.pc_1 === intent.uh_1 ? element.nd_1 : false) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    var tmp0_elvis_lhs = tmp$ret$1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var accuser = tmp;
    var tmp$ret$3;
    $l$block_0: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var tmp0_iterator_0 = $this.fh_1.n9_1.n();
      while (tmp0_iterator_0.o()) {
        var element_0 = tmp0_iterator_0.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.handleMurderAccusation.<anonymous>' call
        if (element_0.pc_1 === intent.ci_1 ? element_0.nd_1 : false) {
          tmp$ret$3 = element_0;
          break $l$block_0;
        }
      }
      tmp$ret$3 = null;
    }
    var tmp1_elvis_lhs = tmp$ret$3;
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var suspect = tmp_0;
    var offset = now.f6($this.fh_1.q8_1);
    if (suspect.wc_1.equals(PlayerRole_MURDERER_getInstance())) {
      $this.hh_1.k(new MatchEvent(offset, 'ACCUSE', accuser.qc_1, suspect.qc_1, suspect.yc_1, suspect.zc_1, 0.0, accuser.qc_1 + ' exposed Murderer ' + suspect.qc_1 + '!'));
      var tmp_1 = $this;
      var tmp_2 = $this.fh_1;
      // Inline function 'kotlin.collections.map' call
      var this_0 = $this.fh_1.n9_1;
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var tmp0_iterator_1 = this_0.n();
      while (tmp0_iterator_1.o()) {
        var item = tmp0_iterator_1.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.handleMurderAccusation.<anonymous>' call
        var tmp0_subject = item.pc_1;
        var tmp_3;
        if (tmp0_subject === suspect.pc_1) {
          var tmp1_role = PlayerRole_ELIMINATED_getInstance();
          tmp_3 = item.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp1_role, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, false, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, now, offset);
        } else if (tmp0_subject === accuser.pc_1) {
          tmp_3 = item.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, item.kd_1 + 300 | 0);
        } else {
          tmp_3 = item;
        }
        var tmp$ret$4 = tmp_3;
        destination.k(tmp$ret$4);
      }
      tmp_1.fh_1 = tmp_2.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, destination, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, pushAlert($this, $this.fh_1.aa_1, 'Murderer Caught!', accuser.qc_1 + ' correctly accused ' + suspect.qc_1 + '!', true, now));
    } else {
      $this.hh_1.k(new MatchEvent(offset, 'ACCUSE', accuser.qc_1, suspect.qc_1, accuser.yc_1, accuser.zc_1, 0.0, 'False accusation by ' + accuser.qc_1 + ' eliminated both!'));
      var tmp_4 = $this;
      var tmp_5 = $this.fh_1;
      // Inline function 'kotlin.collections.map' call
      var this_1 = $this.fh_1.n9_1;
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
      var tmp0_iterator_2 = this_1.n();
      while (tmp0_iterator_2.o()) {
        var item_0 = tmp0_iterator_2.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.handleMurderAccusation.<anonymous>' call
        var tmp_6;
        if (item_0.pc_1 === accuser.pc_1 ? true : item_0.pc_1 === suspect.pc_1) {
          var tmp0_role = PlayerRole_ELIMINATED_getInstance();
          tmp_6 = item_0.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp0_role, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, false, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, now, offset);
        } else {
          tmp_6 = item_0;
        }
        var tmp$ret$7 = tmp_6;
        destination_0.k(tmp$ret$7);
      }
      tmp_4.fh_1 = tmp_5.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, destination_0, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, pushAlert($this, $this.fh_1.aa_1, 'Wrong Accusation!', accuser.qc_1 + ' wrongly accused ' + suspect.qc_1 + '\u2014both eliminated!', true, now));
    }
    $this.fh_1 = evaluateWinConditions($this, $this.fh_1, now);
  }
  function handleUseItem($this, intent, now) {
    var cfg = $this.fh_1.n8_1;
    var isAdminFree = intent.gi_1 ? intent.di_1 === '0907' : false;
    if (!cfg.tb_1 ? !isAdminFree : false)
      return Unit_instance;
    var tmp0_elvis_lhs = intent.ei_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var item = tmp;
    if (!cfg.cc_1.t(item) ? !isAdminFree : false)
      return Unit_instance;
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var tmp0_iterator = $this.fh_1.n9_1.n();
      while (tmp0_iterator.o()) {
        var element = tmp0_iterator.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.handleUseItem.<anonymous>' call
        if ((element.pc_1 === intent.uh_1 ? element.nd_1 : false) ? !element.vc_1 : false) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    var tmp1_elvis_lhs = tmp$ret$1;
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var player = tmp_0;
    if ((!player.wc_1.gg() ? !cfg.ub_1 : false) ? !isAdminFree : false)
      return Unit_instance;
    var itemCost = isAdminFree ? 0 : cfg.li(item);
    var itemDurSec = cfg.mi(item);
    var itemRadMeters = cfg.ni(item);
    var baseCooldownSec = cfg.oi(item);
    var tmp2_elvis_lhs = player.ie_1.f2(item.u5_1);
    var cdUntil = tmp2_elvis_lhs == null ? new Long(0, 0) : tmp2_elvis_lhs;
    if (!isAdminFree ? cdUntil.j5(now) > 0 : false)
      return Unit_instance;
    if (player.id_1 < itemCost)
      return Unit_instance;
    var tmp_1;
    if (isAdminFree) {
      tmp_1 = 0;
    } else if (player.wc_1.gg()) {
      // Inline function 'kotlin.math.max' call
      var b = cfg.ac_1;
      tmp_1 = Math.max(baseCooldownSec, b);
    } else {
      // Inline function 'kotlin.math.max' call
      var b_0 = cfg.zb_1;
      tmp_1 = Math.max(baseCooldownSec, b_0);
    }
    var roleCooldownSec = tmp_1;
    var offset = now.f6($this.fh_1.q8_1);
    var newCooldowns = isAdminFree ? player.ie_1 : plus_0(player.ie_1, to(item.u5_1, now.f5(numberToLong(roleCooldownSec).g6(new Long(1000, 0)))));
    var remainingCredits = coerceAtLeast_1(player.id_1 - itemCost | 0, 0);
    var nextObjects = $this.fh_1.o9_1;
    var nextPlayers = $this.fh_1.n9_1;
    var nextAlerts = $this.fh_1.aa_1;
    var zoneLat = $this.fh_1.v8_1;
    var zoneLon = $this.fh_1.w8_1;
    var zoneRad = $this.fh_1.x8_1;
    var pingTriggered = false;
    switch (item.v5_1) {
      case 0:
        nextPlayers = updateCost($this, nextPlayers, player.pc_1, remainingCredits, newCooldowns);
        pingTriggered = true;
        var tmp$ret$7;
        $l$block_1: {
          // Inline function 'kotlin.collections.minByOrNull' call
          // Inline function 'kotlin.collections.filter' call
          // Inline function 'kotlin.collections.filterTo' call
          var this_0 = $this.fh_1.n9_1;
          var destination = ArrayList_init_$Create$();
          var tmp0_iterator_0 = this_0.n();
          while (tmp0_iterator_0.o()) {
            var element_0 = tmp0_iterator_0.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.handleUseItem.<anonymous>' call
            if (((element_0.nd_1 ? !element_0.vc_1 : false) ? !(element_0.pc_1 === player.pc_1) : false) ? !element_0.wc_1.gg() : false) {
              destination.k(element_0);
            }
          }
          var iterator = destination.n();
          if (!iterator.o()) {
            tmp$ret$7 = null;
            break $l$block_1;
          }
          var minElem = iterator.p();
          if (!iterator.o()) {
            tmp$ret$7 = minElem;
            break $l$block_1;
          }
          // Inline function 'com.seekzone.app.engine.GameEngine.handleUseItem.<anonymous>' call
          var it = minElem;
          var minValue = GeoMath_instance.ye(player.yc_1, player.zc_1, it.yc_1, it.zc_1);
          do {
            var e = iterator.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.handleUseItem.<anonymous>' call
            var v = GeoMath_instance.ye(player.yc_1, player.zc_1, e.yc_1, e.zc_1);
            if (compareTo(minValue, v) > 0) {
              minElem = e;
              minValue = v;
            }
          }
           while (iterator.o());
          tmp$ret$7 = minElem;
        }

        var nearestPrey = tmp$ret$7;
        var tmp_2;
        if (nearestPrey == null) {
          tmp_2 = null;
        } else {
          // Inline function 'kotlin.let' call
          // Inline function 'kotlin.contracts.contract' call
          // Inline function 'com.seekzone.app.engine.GameEngine.handleUseItem.<anonymous>' call
          tmp_2 = '' + roundToInt(GeoMath_instance.ye(player.yc_1, player.zc_1, nearestPrey.yc_1, nearestPrey.zc_1)) + 'm (' + roundToInt(GeoMath_instance.ye(player.yc_1, player.zc_1, nearestPrey.yc_1, nearestPrey.zc_1) * 3.28084) + ' ft)';
        }

        var tmp5_elvis_lhs = tmp_2;
        var distStr = tmp5_elvis_lhs == null ? 'no active hiders' : tmp5_elvis_lhs;
        $this.hh_1.k(new MatchEvent(offset, 'PING', player.qc_1, null, player.yc_1, player.zc_1, 0.0, player.qc_1 + ' triggered Ping (nearest: ' + distStr + ')'));
        nextAlerts = pushAlert($this, nextAlerts, 'Radar Ping!', 'Nearest Hider: ' + distStr + ' \u2022 All pings refreshed!', true, now);
        break;
      case 1:
        // Inline function 'kotlin.collections.randomOrNull' call

        // Inline function 'kotlin.collections.filter' call

        // Inline function 'kotlin.collections.filterTo' call

        var this_1 = nextPlayers;
        var destination_0 = ArrayList_init_$Create$();
        var tmp0_iterator_1 = this_1.n();
        while (tmp0_iterator_1.o()) {
          var element_1 = tmp0_iterator_1.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.handleUseItem.<anonymous>' call
          if ((((element_1.nd_1 ? !element_1.vc_1 : false) ? !(element_1.pc_1 === player.pc_1) : false) ? !element_1.wc_1.gg() : false) ? element_1.qd_1.j5(now) <= 0 : false) {
            destination_0.k(element_1);
          }
        }

        var targetHider = randomOrNull(destination_0, Default_getInstance());
        // Inline function 'kotlin.collections.map' call

        var this_2 = nextPlayers;
        // Inline function 'kotlin.collections.mapTo' call

        var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
        var tmp0_iterator_2 = this_2.n();
        while (tmp0_iterator_2.o()) {
          var item_0 = tmp0_iterator_2.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.handleUseItem.<anonymous>' call
          var tmp_3;
          if (item_0.pc_1 === player.pc_1) {
            var tmp1_scannerUntil = now.f5(numberToLong(itemDurSec).g6(new Long(1000, 0)));
            var tmp2_scannerTargetId = targetHider == null ? null : targetHider.pc_1;
            tmp_3 = item_0.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, remainingCredits, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp1_scannerUntil, tmp2_scannerTargetId, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, newCooldowns);
          } else if (!(targetHider == null) ? item_0.pc_1 === targetHider.pc_1 : false) {
            tmp_3 = item_0.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, item_0.yc_1, item_0.zc_1, VOID, VOID, VOID, now);
          } else {
            tmp_3 = item_0;
          }
          var tmp$ret$16 = tmp_3;
          destination_1.k(tmp$ret$16);
        }

        nextPlayers = destination_1;
        var tmp_4 = targetHider == null ? null : targetHider.qc_1;
        var tmp8_elvis_lhs = targetHider == null ? null : targetHider.qc_1;
        $this.hh_1.k(new MatchEvent(offset, 'ITEM', player.qc_1, tmp_4, player.yc_1, player.zc_1, itemRadMeters, player.qc_1 + ' scanned ' + (tmp8_elvis_lhs == null ? 'arena' : tmp8_elvis_lhs)));
        var tmp_5 = nextAlerts;
        var tmp10_elvis_lhs = targetHider == null ? null : targetHider.qc_1;
        nextAlerts = pushAlert($this, tmp_5, 'Scanner Active', 'Tracking ' + (tmp10_elvis_lhs == null ? 'hider' : tmp10_elvis_lhs) + ' for ' + itemDurSec + 's!', true, now);
        break;
      case 6:
        // Inline function 'kotlin.collections.map' call

        var this_3 = nextPlayers;
        // Inline function 'kotlin.collections.mapTo' call

        var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
        var tmp0_iterator_3 = this_3.n();
        while (tmp0_iterator_3.o()) {
          var item_1 = tmp0_iterator_3.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.handleUseItem.<anonymous>' call
          var tmp_6;
          if (item_1.pc_1 === player.pc_1) {
            var tmp0_revealUntil = now.f5(numberToLong(itemDurSec).g6(new Long(1000, 0)));
            tmp_6 = item_1.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, remainingCredits, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp0_revealUntil, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, newCooldowns);
          } else if (((item_1.nd_1 ? !item_1.vc_1 : false) ? !item_1.wc_1.gg() : false) ? item_1.qd_1.j5(now) <= 0 : false) {
            tmp_6 = item_1.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, item_1.yc_1, item_1.zc_1, VOID, VOID, VOID, now);
          } else {
            tmp_6 = item_1;
          }
          var tmp$ret$19 = tmp_6;
          destination_2.k(tmp$ret$19);
        }

        nextPlayers = destination_2;
        $this.hh_1.k(new MatchEvent(offset, 'ITEM', player.qc_1, null, player.yc_1, player.zc_1, 0.0, player.qc_1 + ' activated REVEAL'));
        nextAlerts = pushAlert($this, nextAlerts, 'ALL HIDERS REVEALED!', player.qc_1 + ' revealed all hiders for ' + itemDurSec + 's!', true, now);
        break;
      case 11:
        var decoyPos = (!(intent.zh_1 === 0.0) ? !(intent.ai_1 === 0.0) : false) ? new LatLon(intent.zh_1, intent.ai_1) : GeoMath_instance.ig(player.yc_1, player.zc_1, 28.0);
        nextObjects = plus(nextObjects, new DeployedObject(VOID, TacticalItemType_DECOY_getInstance(), player.pc_1, player.qc_1, decoyPos.jf_1, decoyPos.kf_1, itemRadMeters, now, now.f5(numberToLong(itemDurSec).g6(new Long(1000, 0)))));
        nextPlayers = updateCost($this, nextPlayers, player.pc_1, remainingCredits, newCooldowns);
        $this.hh_1.k(new MatchEvent(offset, 'DECOY', player.qc_1, null, decoyPos.jf_1, decoyPos.kf_1, itemRadMeters, player.qc_1 + ' dropped a Decoy ping!'));
        break;
      case 10:
        // Inline function 'kotlin.collections.map' call

        var this_4 = nextPlayers;
        // Inline function 'kotlin.collections.mapTo' call

        var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_4, 10));
        var tmp0_iterator_4 = this_4.n();
        while (tmp0_iterator_4.o()) {
          var item_2 = tmp0_iterator_4.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.handleUseItem.<anonymous>' call
          var tmp_7;
          if (item_2.pc_1 === player.pc_1) {
            var tmp0_shieldRemainingMs = numberToLong(itemDurSec).g6(new Long(1000, 0));
            tmp_7 = item_2.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, remainingCredits, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp0_shieldRemainingMs, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, newCooldowns);
          } else {
            tmp_7 = item_2;
          }
          var tmp$ret$22 = tmp_7;
          destination_3.k(tmp$ret$22);
        }

        nextPlayers = destination_3;
        $this.hh_1.k(new MatchEvent(offset, 'ITEM', player.qc_1, null, player.yc_1, player.zc_1, 0.0, player.qc_1 + ' activated Zone Shield (' + itemDurSec + 's outside zone)'));
        nextAlerts = pushAlert($this, nextAlerts, 'Zone Shield', player.qc_1 + ': ' + itemDurSec + 's protection (only ticks outside red zone)!', false, now);
        break;
      case 3:
      case 13:
        // Inline function 'kotlin.collections.map' call

        var this_5 = nextPlayers;
        // Inline function 'kotlin.collections.mapTo' call

        var destination_4 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_5, 10));
        var tmp0_iterator_5 = this_5.n();
        while (tmp0_iterator_5.o()) {
          var item_3 = tmp0_iterator_5.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.handleUseItem.<anonymous>' call
          var tmp_8;
          if (item_3.pc_1 === player.pc_1) {
            var tmp0_ghostUntil = now.f5(numberToLong(itemDurSec).g6(new Long(1000, 0)));
            tmp_8 = item_3.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, remainingCredits, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp0_ghostUntil, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, newCooldowns);
          } else {
            tmp_8 = item_3;
          }
          var tmp$ret$25 = tmp_8;
          destination_4.k(tmp$ret$25);
        }

        nextPlayers = destination_4;
        $this.hh_1.k(new MatchEvent(offset, 'ITEM', player.qc_1, null, player.yc_1, player.zc_1, 0.0, player.qc_1 + ' activated ' + item.lg_1));
        nextAlerts = pushAlert($this, nextAlerts, item.lg_1, 'A player vanished from radar!', false, now);
        break;
      case 9:
        // Inline function 'kotlin.collections.map' call

        var this_6 = nextPlayers;
        // Inline function 'kotlin.collections.mapTo' call

        var destination_5 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_6, 10));
        var tmp0_iterator_6 = this_6.n();
        while (tmp0_iterator_6.o()) {
          var item_4 = tmp0_iterator_6.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.handleUseItem.<anonymous>' call
          var tmp_9;
          if (item_4.pc_1 === player.pc_1) {
            var tmp0_sixthSenseUntil = now.f5(numberToLong(itemDurSec).g6(new Long(1000, 0)));
            tmp_9 = item_4.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, remainingCredits, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp0_sixthSenseUntil, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, newCooldowns);
          } else {
            tmp_9 = item_4;
          }
          var tmp$ret$28 = tmp_9;
          destination_5.k(tmp$ret$28);
        }

        nextPlayers = destination_5;
        $this.hh_1.k(new MatchEvent(offset, 'ITEM', player.qc_1, null, player.yc_1, player.zc_1, 0.0, player.qc_1 + ' activated Sixth Sense'));
        break;
      case 2:
        var alarmLat = !(intent.zh_1 === 0.0) ? intent.zh_1 : player.yc_1;
        var alarmLon = !(intent.ai_1 === 0.0) ? intent.ai_1 : player.zc_1;
        nextObjects = plus(nextObjects, new DeployedObject(VOID, TacticalItemType_PROXIMITY_ALARM_getInstance(), player.pc_1, player.qc_1, alarmLat, alarmLon, itemRadMeters, now, now.f5(numberToLong(itemDurSec).g6(new Long(1000, 0)))));
        nextPlayers = updateCost($this, nextPlayers, player.pc_1, remainingCredits, newCooldowns);
        $this.hh_1.k(new MatchEvent(offset, 'ITEM', player.qc_1, null, alarmLat, alarmLon, itemRadMeters, player.qc_1 + ' planted Proximity Alarm'));
        break;
      case 4:
        var shrinkBy = itemRadMeters > 0.0 ? itemRadMeters : 15.24;
        zoneRad = coerceAtLeast($this.fh_1.x8_1 - shrinkBy, 15.0);
        nextPlayers = updateCost($this, nextPlayers, player.pc_1, remainingCredits, newCooldowns);
        $this.ih_1.k(new ZoneSnapshot(offset, zoneLat, zoneLon, zoneRad, $this.fh_1.t8_1));
        $this.hh_1.k(new MatchEvent(offset, 'ZONE_MOVE', player.qc_1, null, zoneLat, zoneLon, zoneRad, player.qc_1 + ' shrank the Red Zone by ' + roundToInt(shrinkBy * 3.28084) + ' ft!'));
        nextAlerts = pushAlert($this, nextAlerts, 'Zone Shrunk!', player.qc_1 + ' shrank the red zone by ' + roundToInt(shrinkBy * 3.28084) + ' ft!', true, now);
        break;
      case 14:
        var freezeRad = itemRadMeters > 0.0 ? itemRadMeters : 200.0;
        // Inline function 'kotlin.collections.map' call

        var this_7 = nextPlayers;
        // Inline function 'kotlin.collections.mapTo' call

        var destination_6 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_7, 10));
        var tmp0_iterator_7 = this_7.n();
        while (tmp0_iterator_7.o()) {
          var item_5 = tmp0_iterator_7.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.handleUseItem.<anonymous>' call
          var tmp_10;
          if (item_5.pc_1 === player.pc_1) {
            tmp_10 = item_5.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, remainingCredits, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, newCooldowns);
          } else if ((item_5.nd_1 ? item_5.wc_1.gg() : false) ? GeoMath_instance.ye(player.yc_1, player.zc_1, item_5.yc_1, item_5.zc_1) <= freezeRad : false) {
            tmp_10 = item_5.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, now.f5(numberToLong(itemDurSec).g6(new Long(1000, 0))), item_5.yc_1, item_5.zc_1);
          } else {
            tmp_10 = item_5;
          }
          var tmp$ret$31 = tmp_10;
          destination_6.k(tmp$ret$31);
        }

        nextPlayers = destination_6;
        $this.hh_1.k(new MatchEvent(offset, 'FREEZE', player.qc_1, null, player.yc_1, player.zc_1, freezeRad, player.qc_1 + ' froze nearby seekers for ' + itemDurSec + 's!'));
        nextAlerts = pushAlert($this, nextAlerts, 'SEEKERS FROZEN!', 'Seekers within ' + roundToInt(freezeRad * 3.28084) + ' ft are frozen for ' + itemDurSec + 's!', true, now);
        break;
      case 15:
        // Inline function 'kotlin.collections.map' call

        var this_8 = nextPlayers;
        // Inline function 'kotlin.collections.mapTo' call

        var destination_7 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_8, 10));
        var tmp0_iterator_8 = this_8.n();
        while (tmp0_iterator_8.o()) {
          var item_6 = tmp0_iterator_8.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.handleUseItem.<anonymous>' call
          var tmp_11;
          if (item_6.pc_1 === player.pc_1) {
            var tmp0_undercoverUntil = now.f5(numberToLong(itemDurSec).g6(new Long(1000, 0)));
            tmp_11 = item_6.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, remainingCredits, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp0_undercoverUntil, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, newCooldowns);
          } else {
            tmp_11 = item_6;
          }
          var tmp$ret$34 = tmp_11;
          destination_7.k(tmp$ret$34);
        }

        nextPlayers = destination_7;
        $this.hh_1.k(new MatchEvent(offset, 'ITEM', player.qc_1, null, player.yc_1, player.zc_1, 0.0, player.qc_1 + ' went Undercover (' + itemDurSec + 's)'));
        break;
      case 8:
        nextObjects = plus(nextObjects, new DeployedObject(VOID, TacticalItemType_SMOKE_BOMB_getInstance(), player.pc_1, player.qc_1, player.yc_1, player.zc_1, itemRadMeters, now, now.f5(numberToLong(itemDurSec).g6(new Long(1000, 0)))));
        nextPlayers = updateCost($this, nextPlayers, player.pc_1, remainingCredits, newCooldowns);
        $this.hh_1.k(new MatchEvent(offset, 'SMOKE', player.qc_1, null, player.yc_1, player.zc_1, itemRadMeters, player.qc_1 + ' threw a Smoke Bomb!'));
        break;
      case 12:
        // Inline function 'kotlin.collections.map' call

        var this_9 = nextPlayers;
        // Inline function 'kotlin.collections.mapTo' call

        var destination_8 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_9, 10));
        var tmp0_iterator_9 = this_9.n();
        while (tmp0_iterator_9.o()) {
          var item_7 = tmp0_iterator_9.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.handleUseItem.<anonymous>' call
          var tmp_12;
          if (item_7.pc_1 === player.pc_1) {
            var tmp0_gutFeelingUntil = now.f5(numberToLong(itemDurSec).g6(new Long(1000, 0)));
            tmp_12 = item_7.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, remainingCredits, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp0_gutFeelingUntil, VOID, VOID, VOID, VOID, VOID, VOID, newCooldowns);
          } else {
            tmp_12 = item_7;
          }
          var tmp$ret$37 = tmp_12;
          destination_8.k(tmp$ret$37);
        }

        nextPlayers = destination_8;
        $this.hh_1.k(new MatchEvent(offset, 'ITEM', player.qc_1, null, player.yc_1, player.zc_1, 0.0, player.qc_1 + ' activated Gut Feeling'));
        break;
      case 5:
        // Inline function 'kotlin.collections.map' call

        var this_10 = nextPlayers;
        // Inline function 'kotlin.collections.mapTo' call

        var destination_9 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_10, 10));
        var tmp0_iterator_10 = this_10.n();
        while (tmp0_iterator_10.o()) {
          var item_8 = tmp0_iterator_10.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.handleUseItem.<anonymous>' call
          var tmp_13;
          if (item_8.pc_1 === player.pc_1) {
            var tmp0_trackerUntil = now.f5(numberToLong(itemDurSec).g6(new Long(1000, 0)));
            tmp_13 = item_8.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, remainingCredits, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp0_trackerUntil, VOID, VOID, VOID, VOID, VOID, newCooldowns);
          } else {
            tmp_13 = item_8;
          }
          var tmp$ret$40 = tmp_13;
          destination_9.k(tmp$ret$40);
        }

        nextPlayers = destination_9;
        $this.hh_1.k(new MatchEvent(offset, 'ITEM', player.qc_1, null, player.yc_1, player.zc_1, 0.0, player.qc_1 + ' activated Track'));
        break;
      case 7:
        nextObjects = plus(nextObjects, new DeployedObject(VOID, TacticalItemType_NUKE_getInstance(), player.pc_1, player.qc_1, player.yc_1, player.zc_1, itemRadMeters, now, now.f5(numberToLong(itemDurSec).g6(new Long(1000, 0)))));
        nextPlayers = updateCost($this, nextPlayers, player.pc_1, remainingCredits, newCooldowns);
        $this.hh_1.k(new MatchEvent(offset, 'NUKE', player.qc_1, null, player.yc_1, player.zc_1, itemRadMeters, player.qc_1 + ' armed a ' + itemDurSec + 's Nuke!'));
        nextAlerts = pushAlert($this, nextAlerts, 'NUKE ARMED (' + itemDurSec + 's)!', '' + roundToInt(itemRadMeters * 3.28084) + ' ft blast zone armed near ' + player.qc_1 + '\u2014EVACUATE!', true, now);
        break;
    }
    var tmp11_$this = $this.fh_1;
    var tmp12_players = nextPlayers;
    var tmp13_deployedObjects = nextObjects;
    var tmp14_alerts = nextAlerts;
    var tmp17_currentZoneRadiusMeters = zoneRad;
    // Inline function 'kotlin.Long.plus' call
    var tmp18_sequence = $this.fh_1.ea_1.f5(toLong(1));
    var nextSt = tmp11_$this.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, zoneLat, zoneLon, tmp17_currentZoneRadiusMeters, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp12_players, tmp13_deployedObjects, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp14_alerts, VOID, VOID, VOID, tmp18_sequence);
    if (pingTriggered) {
      nextSt = triggerPingWave($this, nextSt, now, numberToLong($this.fh_1.n8_1.hb_1).g6(new Long(1000, 0)));
    }
    $this.fh_1 = nextSt;
  }
  function tickAutoTagAndDisputes($this, cur, now) {
    var next = cur;
    var alert = null;
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var this_0 = cur.x9_1;
    var destination = ArrayList_init_$Create$();
    var tmp0_iterator = this_0.n();
    while (tmp0_iterator.o()) {
      var element = tmp0_iterator.p();
      // Inline function 'com.seekzone.app.engine.GameEngine.tickAutoTagAndDisputes.<anonymous>' call
      if (now.j5(element.ah_1) >= 0) {
        destination.k(element);
      }
    }
    var expiredDisputes = destination;
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!expiredDisputes.v()) {
      var tmp = next;
      // Inline function 'kotlin.collections.filter' call
      // Inline function 'kotlin.collections.filterTo' call
      var this_1 = cur.x9_1;
      var destination_0 = ArrayList_init_$Create$();
      var tmp0_iterator_0 = this_1.n();
      while (tmp0_iterator_0.o()) {
        var element_0 = tmp0_iterator_0.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.tickAutoTagAndDisputes.<anonymous>' call
        if (now.j5(element_0.ah_1) < 0) {
          destination_0.k(element_0);
        }
      }
      next = tmp.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, destination_0);
      var tmp0_iterator_1 = expiredDisputes.n();
      while (tmp0_iterator_1.o()) {
        var d = tmp0_iterator_1.p();
        var tmp$ret$8;
        $l$block: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_2 = next.n9_1.n();
          while (tmp0_iterator_2.o()) {
            var element_1 = tmp0_iterator_2.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.tickAutoTagAndDisputes.<anonymous>' call
            if (element_1.pc_1 === d.vg_1) {
              tmp$ret$8 = element_1;
              break $l$block;
            }
          }
          tmp$ret$8 = null;
        }
        var s = tmp$ret$8;
        var tmp$ret$10;
        $l$block_0: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_3 = next.n9_1.n();
          while (tmp0_iterator_3.o()) {
            var element_2 = tmp0_iterator_3.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.tickAutoTagAndDisputes.<anonymous>' call
            if (element_2.pc_1 === d.xg_1) {
              tmp$ret$10 = element_2;
              break $l$block_0;
            }
          }
          tmp$ret$10 = null;
        }
        var h = tmp$ret$10;
        if ((!(s == null) ? !(h == null) : false) ? h.nd_1 : false) {
          next = applyTagEffect($this, next, s, h, now, 'AUTO_TAG');
        }
      }
    }
    var autoActive = cur.n8_1.cb_1 ? true : cur.n8_1.bb_1.equals(TaggingMethod_AUTO_getInstance());
    if (!autoActive ? true : now.f6($this.ph_1).j5(new Long(500, 0)) < 0) {
      return to(next, alert);
    }
    $this.ph_1 = now;
    var holdDurationMs = numberToLong(coerceIn(cur.n8_1.db_1, 0, 20)).g6(new Long(1000, 0));
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var this_2 = next.n9_1;
    var destination_1 = ArrayList_init_$Create$();
    var tmp0_iterator_4 = this_2.n();
    while (tmp0_iterator_4.o()) {
      var element_3 = tmp0_iterator_4.p();
      // Inline function 'com.seekzone.app.engine.GameEngine.tickAutoTagAndDisputes.<anonymous>' call
      if ((((element_3.nd_1 ? !element_3.vc_1 : false) ? !element_3.od_1 : false) ? element_3.yd_1.j5(now) <= 0 : false) ? element_3.wc_1.gg() ? true : cur.n8_1.ha_1.equals(GameMode_SARDINES_getInstance()) : false) {
        destination_1.k(element_3);
      }
    }
    var hunters = destination_1;
    var updatedPlayers = toMutableList(next.n9_1);
    var inductionVariable = 0;
    var last = updatedPlayers.s() - 1 | 0;
    if (inductionVariable <= last)
      $l$loop: do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var target = updatedPlayers.z(i);
        if ((!target.nd_1 ? true : target.vc_1) ? true : target.od_1)
          continue $l$loop;
        var tmp$ret$17;
        $l$block_3: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_5 = hunters.n();
          while (tmp0_iterator_5.o()) {
            var element_4 = tmp0_iterator_5.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.tickAutoTagAndDisputes.<anonymous>' call
            var tmp_0;
            var tmp_1;
            if (((!(element_4.pc_1 === target.pc_1) ? !(cur.n8_1.ha_1.equals(GameMode_SARDINES_getInstance()) ? !element_4.wc_1.equals(PlayerRole_SEEKER_getInstance()) : false) : false) ? canTagTarget($this, element_4, target, cur.n8_1.ha_1) : false) ? GeoMath_instance.ye(element_4.yc_1, element_4.zc_1, target.yc_1, target.zc_1) <= cur.n8_1.fb_1 : false) {
              var tmp$ret$14;
              $l$block_2: {
                // Inline function 'kotlin.collections.none' call
                var this_3 = next.x9_1;
                var tmp_2;
                if (isInterface(this_3, Collection)) {
                  tmp_2 = this_3.v();
                } else {
                  tmp_2 = false;
                }
                if (tmp_2) {
                  tmp$ret$14 = true;
                  break $l$block_2;
                }
                var tmp0_iterator_6 = this_3.n();
                while (tmp0_iterator_6.o()) {
                  var element_5 = tmp0_iterator_6.p();
                  // Inline function 'com.seekzone.app.engine.GameEngine.tickAutoTagAndDisputes.<anonymous>.<anonymous>' call
                  if (element_5.xg_1 === target.pc_1) {
                    tmp$ret$14 = false;
                    break $l$block_2;
                  }
                }
                tmp$ret$14 = true;
              }
              tmp_1 = tmp$ret$14;
            } else {
              tmp_1 = false;
            }
            if (tmp_1) {
              var tmp0_elvis_lhs = $this.jh_1.f2(element_4.pc_1 + '_' + target.pc_1);
              tmp_0 = (tmp0_elvis_lhs == null ? new Long(0, 0) : tmp0_elvis_lhs).j5(now) <= 0;
            } else {
              tmp_0 = false;
            }
            if (tmp_0) {
              tmp$ret$17 = element_4;
              break $l$block_3;
            }
          }
          tmp$ret$17 = null;
        }
        var closeHunter = tmp$ret$17;
        if (closeHunter == null) {
          if (!(target.je_1 == null)) {
            updatedPlayers.m1(i, target.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, null, new Long(0, 0)));
          }
        } else {
          var tmp_3;
          if (target.je_1 === closeHunter.pc_1 ? target.ke_1.j5(new Long(0, 0)) > 0 : false) {
            tmp_3 = target.ke_1;
          } else {
            tmp_3 = now;
          }
          var startAt = tmp_3;
          updatedPlayers.m1(i, target.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, closeHunter.pc_1, startAt));
          if (now.f6(startAt).j5(holdDurationMs) >= 0) {
            updatedPlayers.m1(i, updatedPlayers.z(i).dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, null, new Long(0, 0)));
            if (target.rd_1.j5(now) > 0) {
              updatedPlayers.m1(i, updatedPlayers.z(i).dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, new Long(0, 0)));
              alert = new AlertBanner(VOID, 'Shield Absorbed!', target.qc_1 + "'s Zone Shield blocked an auto-tag!", true, now);
            } else if (cur.n8_1.eb_1) {
              var req = new DisputeRequest(VOID, closeHunter.pc_1, closeHunter.qc_1, target.pc_1, target.qc_1, now, now.f5(new Long(20000, 0)));
              next = next.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, updatedPlayers, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, plus(next.x9_1, req));
              alert = new AlertBanner(VOID, 'Auto-Tag Confirm', closeHunter.qc_1 + ' tagged ' + target.qc_1 + '!', true, now);
              return to(next, alert);
            } else {
              next = applyTagEffect($this, next.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, updatedPlayers), closeHunter, updatedPlayers.z(i), now, 'AUTO_TAG');
              return to(next, null);
            }
          }
        }
      }
       while (inductionVariable <= last);
    return to(next.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, updatedPlayers), alert);
  }
  function tickSpecialModes($this, cur, now) {
    var next = cur;
    var alert = null;
    var cfg = cur.n8_1;
    var offset = now.f6(cur.q8_1);
    switch (cfg.ha_1.v5_1) {
      case 2:
        if (cur.v9_1.wf_1) {
          var tmp$ret$0;
          $l$block: {
            // Inline function 'kotlin.collections.count' call
            var this_0 = cur.n9_1;
            var tmp;
            if (isInterface(this_0, Collection)) {
              tmp = this_0.v();
            } else {
              tmp = false;
            }
            if (tmp) {
              tmp$ret$0 = 0;
              break $l$block;
            }
            var count = 0;
            var tmp0_iterator = this_0.n();
            while (tmp0_iterator.o()) {
              var element = tmp0_iterator.p();
              // Inline function 'com.seekzone.app.engine.GameEngine.tickSpecialModes.<anonymous>' call
              if (((element.nd_1 ? !element.vc_1 : false) ? element.wc_1.equals(PlayerRole_SURVIVOR_getInstance()) : false) ? GeoMath_instance.ye(element.yc_1, element.zc_1, cur.v9_1.sf_1, cur.v9_1.tf_1) <= cur.v9_1.uf_1 : false) {
                count = count + 1 | 0;
                checkCountOverflow(count);
              }
            }
            tmp$ret$0 = count;
          }
          var survivorsInside = tmp$ret$0;
          var nextProg = survivorsInside > 0 ? coerceAtMost_0(cur.v9_1.vf_1 + 6 | 0, 100) : coerceAtLeast_1(cur.v9_1.vf_1 - 2 | 0, 0);
          next = next.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, cur.v9_1.pi(VOID, VOID, VOID, nextProg));
          if (nextProg >= 100) {
            $this.hh_1.k(new MatchEvent(offset, 'CURE', 'Survivors', null, cur.v9_1.sf_1, cur.v9_1.tf_1, cur.v9_1.uf_1, 'Survivors claimed the Antidote in The Cure!'));
            next = finishMatch($this, next, 'Survivors Win!', 'Antidote secured in The Cure zone!', now);
          }
        }

        break;
      case 3:
        if (now.f6($this.nh_1).j5(new Long(1000, 0)) >= 0) {
          $this.nh_1 = now;
          var flags = cur.s9_1;
          var players = cur.n9_1;
          var redPts = cur.t9_1;
          var bluePts = cur.u9_1;
          // Inline function 'kotlin.collections.map' call
          var this_1 = players;
          // Inline function 'kotlin.collections.mapTo' call
          var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
          var tmp0_iterator_0 = this_1.n();
          while (tmp0_iterator_0.o()) {
            var item = tmp0_iterator_0.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.tickSpecialModes.<anonymous>' call
            var tmp_0;
            if (!item.nd_1 ? true : item.vc_1) {
              tmp_0 = item;
            } else {
              var myTeam = item.wc_1.equals(PlayerRole_RED_TEAM_getInstance()) ? 'RED' : 'BLUE';
              var enemyTeam = myTeam === 'RED' ? 'BLUE' : 'RED';
              var tmp$ret$3;
              $l$block_0: {
                // Inline function 'kotlin.collections.firstOrNull' call
                var tmp0_iterator_1 = flags.n();
                while (tmp0_iterator_1.o()) {
                  var element_0 = tmp0_iterator_1.p();
                  // Inline function 'com.seekzone.app.engine.GameEngine.tickSpecialModes.<anonymous>.<anonymous>' call
                  if (element_0.mf_1 === enemyTeam) {
                    tmp$ret$3 = element_0;
                    break $l$block_0;
                  }
                }
                tmp$ret$3 = null;
              }
              var enemyFlag = tmp$ret$3;
              var tmp$ret$5;
              $l$block_1: {
                // Inline function 'kotlin.collections.firstOrNull' call
                var tmp0_iterator_2 = flags.n();
                while (tmp0_iterator_2.o()) {
                  var element_1 = tmp0_iterator_2.p();
                  // Inline function 'com.seekzone.app.engine.GameEngine.tickSpecialModes.<anonymous>.<anonymous>' call
                  if (element_1.mf_1 === myTeam) {
                    tmp$ret$5 = element_1;
                    break $l$block_1;
                  }
                }
                tmp$ret$5 = null;
              }
              var myFlag = tmp$ret$5;
              var updatedP = item;
              if (((item.ee_1 == null ? !(enemyFlag == null) : false) ? enemyFlag.rf_1 == null : false) ? GeoMath_instance.ye(item.yc_1, item.zc_1, enemyFlag.pf_1, enemyFlag.qf_1) <= coerceAtLeast(cfg.gc_1, 10.0) : false) {
                // Inline function 'kotlin.collections.map' call
                var this_2 = flags;
                // Inline function 'kotlin.collections.mapTo' call
                var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
                var tmp0_iterator_3 = this_2.n();
                while (tmp0_iterator_3.o()) {
                  var item_0 = tmp0_iterator_3.p();
                  // Inline function 'com.seekzone.app.engine.GameEngine.tickSpecialModes.<anonymous>.<anonymous>' call
                  var tmp_1;
                  if (item_0.mf_1 === enemyTeam) {
                    var tmp0_carrierId = item.pc_1;
                    var tmp1_currentLat = item.yc_1;
                    var tmp2_currentLon = item.zc_1;
                    tmp_1 = item_0.ji(VOID, VOID, VOID, tmp1_currentLat, tmp2_currentLon, tmp0_carrierId);
                  } else {
                    tmp_1 = item_0;
                  }
                  var tmp$ret$6 = tmp_1;
                  destination_0.k(tmp$ret$6);
                }
                flags = destination_0;
                var tmp0_$this = updatedP;
                var tmp1_score = updatedP.kd_1 + 50 | 0;
                updatedP = tmp0_$this.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp1_score, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, enemyTeam);
                alert = new AlertBanner(VOID, 'Flag Taken!', item.qc_1 + ' grabbed the ' + enemyTeam + ' Flag!', true, now);
              } else if (!(item.ee_1 == null)) {
                // Inline function 'kotlin.collections.map' call
                var this_3 = flags;
                // Inline function 'kotlin.collections.mapTo' call
                var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
                var tmp0_iterator_4 = this_3.n();
                while (tmp0_iterator_4.o()) {
                  var item_1 = tmp0_iterator_4.p();
                  // Inline function 'com.seekzone.app.engine.GameEngine.tickSpecialModes.<anonymous>.<anonymous>' call
                  var tmp$ret$9 = item_1.rf_1 === item.pc_1 ? item_1.ji(VOID, VOID, VOID, item.yc_1, item.zc_1) : item_1;
                  destination_1.k(tmp$ret$9);
                }
                flags = destination_1;
                if (!(myFlag == null) ? GeoMath_instance.ye(item.yc_1, item.zc_1, myFlag.nf_1, myFlag.of_1) <= coerceAtLeast(cfg.gc_1, 12.0) : false) {
                  if (myTeam === 'RED') {
                    redPts = redPts + 1 | 0;
                  } else {
                    bluePts = bluePts + 1 | 0;
                  }
                  var capturedTeam = item.ee_1;
                  // Inline function 'kotlin.collections.map' call
                  var this_4 = flags;
                  // Inline function 'kotlin.collections.mapTo' call
                  var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_4, 10));
                  var tmp0_iterator_5 = this_4.n();
                  while (tmp0_iterator_5.o()) {
                    var item_2 = tmp0_iterator_5.p();
                    // Inline function 'com.seekzone.app.engine.GameEngine.tickSpecialModes.<anonymous>.<anonymous>' call
                    var tmp_2;
                    if (item_2.mf_1 === capturedTeam) {
                      var tmp0_currentLat = item_2.nf_1;
                      var tmp1_currentLon = item_2.of_1;
                      tmp_2 = item_2.ji(VOID, VOID, VOID, tmp0_currentLat, tmp1_currentLon, null);
                    } else {
                      tmp_2 = item_2;
                    }
                    var tmp$ret$12 = tmp_2;
                    destination_2.k(tmp$ret$12);
                  }
                  flags = destination_2;
                  var tmp4_$this = updatedP;
                  var tmp5_score = updatedP.kd_1 + 200 | 0;
                  updatedP = tmp4_$this.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp5_score, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, null);
                  $this.hh_1.k(new MatchEvent(offset, 'FLAG', item.qc_1, null, item.yc_1, item.zc_1, 0.0, item.qc_1 + ' captured the ' + capturedTeam + ' Flag! (' + redPts + ' - ' + bluePts + ')'));
                  alert = new AlertBanner(VOID, 'FLAG CAPTURED!', item.qc_1 + ' scored for ' + myTeam + ' Squad! (' + redPts + '-' + bluePts + ')', true, now);
                }
              }
              tmp_0 = updatedP;
            }
            var tmp$ret$15 = tmp_0;
            destination.k(tmp$ret$15);
          }
          players = destination;
          next = next.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, players, VOID, VOID, VOID, VOID, flags, redPts, bluePts);
          if (redPts >= cfg.fc_1) {
            next = finishMatch($this, next, 'Red Squad Wins!', 'Captured ' + redPts + ' flags!', now);
          } else if (bluePts >= cfg.fc_1) {
            next = finishMatch($this, next, 'Blue Squad Wins!', 'Captured ' + bluePts + ' flags!', now);
          }
        }

        break;
      case 6:
        if (cur.w9_1.j5(new Long(0, 0)) > 0 ? now.j5(cur.w9_1) >= 0 : false) {
          var tmp$ret$19;
          $l$block_2: {
            // Inline function 'kotlin.collections.firstOrNull' call
            var tmp0_iterator_6 = cur.n9_1.n();
            while (tmp0_iterator_6.o()) {
              var element_2 = tmp0_iterator_6.p();
              // Inline function 'com.seekzone.app.engine.GameEngine.tickSpecialModes.<anonymous>' call
              if ((element_2.nd_1 ? !element_2.vc_1 : false) ? element_2.wc_1.equals(PlayerRole_BOMB_CARRIER_getInstance()) : false) {
                tmp$ret$19 = element_2;
                break $l$block_2;
              }
            }
            tmp$ret$19 = null;
          }
          var carrier = tmp$ret$19;
          // Inline function 'kotlin.collections.map' call
          var this_5 = cur.n9_1;
          // Inline function 'kotlin.collections.mapTo' call
          var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_5, 10));
          var tmp0_iterator_7 = this_5.n();
          while (tmp0_iterator_7.o()) {
            var item_3 = tmp0_iterator_7.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.tickSpecialModes.<anonymous>' call
            var tmp_3;
            if (item_3.pc_1 === (carrier == null ? null : carrier.pc_1)) {
              var tmp1_role = PlayerRole_ELIMINATED_getInstance();
              tmp_3 = item_3.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp1_role, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, false, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, now, offset);
            } else {
              tmp_3 = item_3;
            }
            var tmp$ret$20 = tmp_3;
            destination_3.k(tmp$ret$20);
          }
          var updated = destination_3;
          // Inline function 'kotlin.collections.filter' call
          // Inline function 'kotlin.collections.filterTo' call
          var this_6 = updated;
          var destination_4 = ArrayList_init_$Create$();
          var tmp0_iterator_8 = this_6.n();
          while (tmp0_iterator_8.o()) {
            var element_3 = tmp0_iterator_8.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.tickSpecialModes.<anonymous>' call
            if (element_3.nd_1 ? !element_3.vc_1 : false) {
              destination_4.k(element_3);
            }
          }
          var survivors = destination_4;
          if (survivors.s() > 1) {
            // Inline function 'kotlin.collections.random' call
            var nextHolder = random(survivors, Default_getInstance());
            // Inline function 'kotlin.collections.map' call
            var this_7 = updated;
            // Inline function 'kotlin.collections.mapTo' call
            var destination_5 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_7, 10));
            var tmp0_iterator_9 = this_7.n();
            while (tmp0_iterator_9.o()) {
              var item_4 = tmp0_iterator_9.p();
              // Inline function 'com.seekzone.app.engine.GameEngine.tickSpecialModes.<anonymous>' call
              var tmp$ret$27 = item_4.pc_1 === nextHolder.pc_1 ? item_4.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, PlayerRole_BOMB_CARRIER_getInstance()) : item_4;
              destination_5.k(tmp$ret$27);
            }
            updated = destination_5;
            var tmp2_elvis_lhs = carrier == null ? null : carrier.qc_1;
            alert = new AlertBanner(VOID, 'BOOM! ' + (tmp2_elvis_lhs == null ? 'Carrier' : tmp2_elvis_lhs) + ' Out!', nextHolder.qc_1 + ' has the new ' + cfg.kc_1 + 's bomb!', true, now);
            next = next.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, updated, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, now.f5(numberToLong(cfg.kc_1).g6(new Long(1000, 0))));
          } else {
            next = next.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, updated);
          }
        }

        break;
      case 10:
        // Inline function 'kotlin.collections.mutableListOf' call

        var activeMeteors = ArrayList_init_$Create$();
        var playersMut = cur.n9_1;
        var tmp3_iterator = cur.q9_1.n();
        while (tmp3_iterator.o()) {
          var m = tmp3_iterator.p();
          if (!m.if_1 ? now.j5(m.gf_1) >= 0 : false) {
            $this.hh_1.k(new MatchEvent(offset, 'METEOR', 'Skyfall', null, m.cf_1, m.df_1, m.ef_1, 'Meteor impacted!'));
            // Inline function 'kotlin.collections.map' call
            var this_8 = playersMut;
            // Inline function 'kotlin.collections.mapTo' call
            var destination_6 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_8, 10));
            var tmp0_iterator_10 = this_8.n();
            while (tmp0_iterator_10.o()) {
              var item_5 = tmp0_iterator_10.p();
              // Inline function 'com.seekzone.app.engine.GameEngine.tickSpecialModes.<anonymous>' call
              var tmp_4;
              if (((item_5.nd_1 ? !item_5.vc_1 : false) ? item_5.rd_1.j5(now) < 0 : false) ? GeoMath_instance.ye(item_5.yc_1, item_5.zc_1, m.cf_1, m.df_1) <= m.ef_1 : false) {
                alert = new AlertBanner(VOID, 'Meteor Hit!', item_5.qc_1 + ' was caught in a blast zone!', true, now);
                var tmp0_role = PlayerRole_ELIMINATED_getInstance();
                tmp_4 = item_5.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp0_role, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, false, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, now, offset);
              } else {
                tmp_4 = item_5;
              }
              var tmp$ret$31 = tmp_4;
              destination_6.k(tmp$ret$31);
            }
            playersMut = destination_6;
            activeMeteors.k(m.qi(VOID, VOID, VOID, VOID, VOID, VOID, VOID, true));
          } else if (now.j5(m.hf_1) < 0) {
            activeMeteors.k(m);
          }
        }

        if (now.f6($this.lh_1).j5(numberToLong(cfg.lc_1).g6(new Long(1000, 0))) >= 0) {
          $this.lh_1 = now;
          var strike = GeoMath_instance.ig(cur.v8_1, cur.w8_1, cur.x8_1 * 0.85);
          var newM = new MeteorHazard(VOID, strike.jf_1, strike.kf_1, cfg.mc_1, now, now.f5(new Long(9000, 0)), now.f5(new Long(15000, 0)));
          activeMeteors.k(newM);
          alert = new AlertBanner(VOID, 'METEOR INCOMING!', '9s until impact\u2014clear blast zones!', true, now);
        }

        next = next.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, playersMut, VOID, VOID, activeMeteors);
        break;
      default:
        break;
    }
    return to(next, alert);
  }
  function evaluateWinConditions($this, cur, now) {
    if (!cur.o8_1.equals(MatchPhase_ACTIVE_getInstance()))
      return cur;
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var this_0 = cur.n9_1;
    var destination = ArrayList_init_$Create$();
    var tmp0_iterator = this_0.n();
    while (tmp0_iterator.o()) {
      var element = tmp0_iterator.p();
      // Inline function 'com.seekzone.app.engine.GameEngine.evaluateWinConditions.<anonymous>' call
      if (!element.vc_1) {
        destination.k(element);
      }
    }
    var activeNonSpec = destination;
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$();
    var tmp0_iterator_0 = activeNonSpec.n();
    while (tmp0_iterator_0.o()) {
      var element_0 = tmp0_iterator_0.p();
      // Inline function 'com.seekzone.app.engine.GameEngine.evaluateWinConditions.<anonymous>' call
      if (element_0.nd_1) {
        destination_0.k(element_0);
      }
    }
    var alive = destination_0;
    var tmp;
    switch (cur.n8_1.ha_1.v5_1) {
      case 0:
      case 1:
        var tmp$ret$6;
        $l$block: {
          // Inline function 'kotlin.collections.count' call
          var tmp_0;
          if (isInterface(alive, Collection)) {
            tmp_0 = alive.v();
          } else {
            tmp_0 = false;
          }
          if (tmp_0) {
            tmp$ret$6 = 0;
            break $l$block;
          }
          var count = 0;
          var tmp0_iterator_1 = alive.n();
          while (tmp0_iterator_1.o()) {
            var element_1 = tmp0_iterator_1.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.evaluateWinConditions.<anonymous>' call
            if (element_1.wc_1.equals(PlayerRole_HIDER_getInstance())) {
              count = count + 1 | 0;
              checkCountOverflow(count);
            }
          }
          tmp$ret$6 = count;
        }

        var hiders = tmp$ret$6;
        tmp = (hiders === 0 ? activeNonSpec.s() > 1 : false) ? finishMatch($this, cur, 'Seekers Win!', 'All hiders were caught inside the zone.', now) : cur;
        break;
      case 5:
        var tmp$ret$8;
        $l$block_0: {
          // Inline function 'kotlin.collections.count' call
          var tmp_1;
          if (isInterface(alive, Collection)) {
            tmp_1 = alive.v();
          } else {
            tmp_1 = false;
          }
          if (tmp_1) {
            tmp$ret$8 = 0;
            break $l$block_0;
          }
          var count_0 = 0;
          var tmp0_iterator_2 = alive.n();
          while (tmp0_iterator_2.o()) {
            var element_2 = tmp0_iterator_2.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.evaluateWinConditions.<anonymous>' call
            if (element_2.wc_1.equals(PlayerRole_HIDER_getInstance()) ? !element_2.od_1 : false) {
              count_0 = count_0 + 1 | 0;
              checkCountOverflow(count_0);
            }
          }
          tmp$ret$8 = count_0;
        }

        var unfrozenHiders = tmp$ret$8;
        tmp = (unfrozenHiders === 0 ? activeNonSpec.s() > 1 : false) ? finishMatch($this, cur, 'Seekers Win!', 'Every hider was frozen simultaneously!', now) : cur;
        break;
      case 2:
        var tmp$ret$10;
        $l$block_1: {
          // Inline function 'kotlin.collections.count' call
          var tmp_2;
          if (isInterface(alive, Collection)) {
            tmp_2 = alive.v();
          } else {
            tmp_2 = false;
          }
          if (tmp_2) {
            tmp$ret$10 = 0;
            break $l$block_1;
          }
          var count_1 = 0;
          var tmp0_iterator_3 = alive.n();
          while (tmp0_iterator_3.o()) {
            var element_3 = tmp0_iterator_3.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.evaluateWinConditions.<anonymous>' call
            if (element_3.wc_1.equals(PlayerRole_SURVIVOR_getInstance())) {
              count_1 = count_1 + 1 | 0;
              checkCountOverflow(count_1);
            }
          }
          tmp$ret$10 = count_1;
        }

        var survivors = tmp$ret$10;
        tmp = (survivors === 0 ? activeNonSpec.s() > 1 : false) ? finishMatch($this, cur, 'Zombies Win!', 'The entire zone was infected!', now) : cur;
        break;
      case 4:
      case 6:
      case 10:
        var tmp_3;
        if (alive.s() <= 1 ? activeNonSpec.s() > 1 : false) {
          var tmp1_safe_receiver = firstOrNull(alive);
          var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.qc_1;
          var champ = tmp2_elvis_lhs == null ? 'No Survivors' : tmp2_elvis_lhs;
          tmp_3 = finishMatch($this, cur, champ + ' Wins!', 'Last player standing in ' + cur.n8_1.ha_1.ti_1 + '!', now);
        } else {
          tmp_3 = cur;
        }

        tmp = tmp_3;
        break;
      case 7:
        var tmp$ret$12;
        $l$block_3: {
          // Inline function 'kotlin.collections.any' call
          var tmp_4;
          if (isInterface(alive, Collection)) {
            tmp_4 = alive.v();
          } else {
            tmp_4 = false;
          }
          if (tmp_4) {
            tmp$ret$12 = false;
            break $l$block_3;
          }
          var tmp0_iterator_4 = alive.n();
          while (tmp0_iterator_4.o()) {
            var element_4 = tmp0_iterator_4.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.evaluateWinConditions.<anonymous>' call
            if (element_4.wc_1.equals(PlayerRole_MR_X_getInstance())) {
              tmp$ret$12 = true;
              break $l$block_3;
            }
          }
          tmp$ret$12 = false;
        }

        var mrXAlive = tmp$ret$12;
        tmp = (!mrXAlive ? activeNonSpec.s() > 1 : false) ? finishMatch($this, cur, 'Detectives Win!', 'Mr. X was cornered and captured!', now) : cur;
        break;
      case 8:
        var tmp$ret$14;
        $l$block_4: {
          // Inline function 'kotlin.collections.count' call
          var tmp_5;
          if (isInterface(alive, Collection)) {
            tmp_5 = alive.v();
          } else {
            tmp_5 = false;
          }
          if (tmp_5) {
            tmp$ret$14 = 0;
            break $l$block_4;
          }
          var count_2 = 0;
          var tmp0_iterator_5 = alive.n();
          while (tmp0_iterator_5.o()) {
            var element_5 = tmp0_iterator_5.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.evaluateWinConditions.<anonymous>' call
            if (element_5.wc_1.equals(PlayerRole_SEEKER_getInstance())) {
              count_2 = count_2 + 1 | 0;
              checkCountOverflow(count_2);
            }
          }
          tmp$ret$14 = count_2;
        }

        var remainingSearchers = tmp$ret$14;
        var tmp_6;
        if (remainingSearchers <= 1 ? activeNonSpec.s() > 2 : false) {
          var tmp$ret$17;
          $l$block_5: {
            // Inline function 'kotlin.collections.firstOrNull' call
            var tmp0_iterator_6 = alive.n();
            while (tmp0_iterator_6.o()) {
              var element_6 = tmp0_iterator_6.p();
              // Inline function 'com.seekzone.app.engine.GameEngine.evaluateWinConditions.<anonymous>' call
              if (element_6.wc_1.equals(PlayerRole_SEEKER_getInstance())) {
                tmp$ret$17 = element_6;
                break $l$block_5;
              }
            }
            tmp$ret$17 = null;
          }
          var tmp3_safe_receiver = tmp$ret$17;
          var tmp4_elvis_lhs = tmp3_safe_receiver == null ? null : tmp3_safe_receiver.qc_1;
          var loser = tmp4_elvis_lhs == null ? 'Final Searcher' : tmp4_elvis_lhs;
          tmp_6 = finishMatch($this, cur, 'Sardines Complete!', loser + ' was the last searcher wandering!', now);
        } else {
          tmp_6 = cur;
        }

        tmp = tmp_6;
        break;
      case 9:
        var tmp$ret$18;
        $l$block_7: {
          // Inline function 'kotlin.collections.any' call
          var tmp_7;
          if (isInterface(alive, Collection)) {
            tmp_7 = alive.v();
          } else {
            tmp_7 = false;
          }
          if (tmp_7) {
            tmp$ret$18 = false;
            break $l$block_7;
          }
          var tmp0_iterator_7 = alive.n();
          while (tmp0_iterator_7.o()) {
            var element_7 = tmp0_iterator_7.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.evaluateWinConditions.<anonymous>' call
            if (element_7.wc_1.equals(PlayerRole_MURDERER_getInstance())) {
              tmp$ret$18 = true;
              break $l$block_7;
            }
          }
          tmp$ret$18 = false;
        }

        var murdererAlive = tmp$ret$18;
        var tmp$ret$20;
        $l$block_8: {
          // Inline function 'kotlin.collections.count' call
          var tmp_8;
          if (isInterface(alive, Collection)) {
            tmp_8 = alive.v();
          } else {
            tmp_8 = false;
          }
          if (tmp_8) {
            tmp$ret$20 = 0;
            break $l$block_8;
          }
          var count_3 = 0;
          var tmp0_iterator_8 = alive.n();
          while (tmp0_iterator_8.o()) {
            var element_8 = tmp0_iterator_8.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.evaluateWinConditions.<anonymous>' call
            if (element_8.wc_1.equals(PlayerRole_INNOCENT_getInstance()) ? true : element_8.wc_1.equals(PlayerRole_SHERIFF_getInstance())) {
              count_3 = count_3 + 1 | 0;
              checkCountOverflow(count_3);
            }
          }
          tmp$ret$20 = count_3;
        }

        var innocentsAlive = tmp$ret$20;
        // Inline function 'kotlin.collections.sumOf' call

        // Inline function 'kotlin.collections.filter' call

        // Inline function 'kotlin.collections.filterTo' call

        var destination_1 = ArrayList_init_$Create$();
        var tmp0_iterator_9 = activeNonSpec.n();
        while (tmp0_iterator_9.o()) {
          var element_9 = tmp0_iterator_9.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.evaluateWinConditions.<anonymous>' call
          if (!element_9.wc_1.equals(PlayerRole_MURDERER_getInstance())) {
            destination_1.k(element_9);
          }
        }

        var sum = 0;
        var tmp0_iterator_10 = destination_1.n();
        while (tmp0_iterator_10.o()) {
          var element_10 = tmp0_iterator_10.p();
          var tmp_9 = sum;
          // Inline function 'com.seekzone.app.engine.GameEngine.evaluateWinConditions.<anonymous>' call
          sum = tmp_9 + element_10.ge_1 | 0;
        }

        var totalTasksDone = sum;
        var tmp$ret$27;
        $l$block_9: {
          // Inline function 'kotlin.collections.count' call
          var tmp_10;
          if (isInterface(activeNonSpec, Collection)) {
            tmp_10 = activeNonSpec.v();
          } else {
            tmp_10 = false;
          }
          if (tmp_10) {
            tmp$ret$27 = 0;
            break $l$block_9;
          }
          var count_4 = 0;
          var tmp0_iterator_11 = activeNonSpec.n();
          while (tmp0_iterator_11.o()) {
            var element_11 = tmp0_iterator_11.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.evaluateWinConditions.<anonymous>' call
            if (!element_11.wc_1.equals(PlayerRole_MURDERER_getInstance())) {
              count_4 = count_4 + 1 | 0;
              checkCountOverflow(count_4);
            }
          }
          tmp$ret$27 = count_4;
        }

        var targetTasks = imul(coerceAtLeast_1(tmp$ret$27, 1), cur.n8_1.nc_1);
        tmp = !murdererAlive ? finishMatch($this, cur, 'Innocents Win!', 'The Murderer was eliminated!', now) : (innocentsAlive === 0 ? activeNonSpec.s() > 1 : false) ? finishMatch($this, cur, 'Murderer Wins!', 'No Innocents remain standing!', now) : totalTasksDone >= targetTasks ? finishMatch($this, cur, 'Innocents Win!', 'All GPS investigation tasks completed!', now) : cur;
        break;
      case 3:
        tmp = cur;
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  }
  function finalizeMatchByTimer($this, cur, now) {
    var tmp;
    switch (cur.n8_1.ha_1.v5_1) {
      case 3:
        var title = cur.t9_1 > cur.u9_1 ? 'Red Squad Wins!' : cur.u9_1 > cur.t9_1 ? 'Blue Squad Wins!' : 'Draw Match!';
        tmp = finishMatch($this, cur, title, 'Final Score: Red ' + cur.t9_1 + ' \u2013 Blue ' + cur.u9_1, now);
        break;
      case 7:
        tmp = finishMatch($this, cur, 'Mr. X Escaped!', 'Survived until the match timer expired!', now);
        break;
      case 0:
      case 1:
      case 5:
        var tmp$ret$0;
        $l$block: {
          // Inline function 'kotlin.collections.count' call
          var this_0 = cur.n9_1;
          var tmp_0;
          if (isInterface(this_0, Collection)) {
            tmp_0 = this_0.v();
          } else {
            tmp_0 = false;
          }
          if (tmp_0) {
            tmp$ret$0 = 0;
            break $l$block;
          }
          var count = 0;
          var tmp0_iterator = this_0.n();
          while (tmp0_iterator.o()) {
            var element = tmp0_iterator.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.finalizeMatchByTimer.<anonymous>' call
            if (((element.nd_1 ? !element.vc_1 : false) ? element.wc_1.equals(PlayerRole_HIDER_getInstance()) : false) ? !element.od_1 : false) {
              count = count + 1 | 0;
              checkCountOverflow(count);
            }
          }
          tmp$ret$0 = count;
        }

        var hidersLeft = tmp$ret$0;
        tmp = hidersLeft > 0 ? finishMatch($this, cur, 'Hiders Win!', '' + hidersLeft + ' hiders survived until time ran out!', now) : finishMatch($this, cur, 'Seekers Win!', 'Time expired with no free hiders.', now);
        break;
      case 2:
        tmp = finishMatch($this, cur, 'Survivors Held Out!', 'Time expired with survivors remaining!', now);
        break;
      default:
        tmp = finishMatch($this, cur, 'Time Up!', cur.n8_1.ha_1.ti_1 + ' match concluded.', now);
        break;
    }
    return tmp;
  }
  function finishMatch($this, cur, title, subtitle, now) {
    recordTrackSample($this, cur, now);
    var elapsed = coerceAtLeast_0(now.f6(cur.q8_1), new Long(1000, 0));
    $this.hh_1.k(new MatchEvent(elapsed, 'END', 'Match', null, cur.v8_1, cur.w8_1, cur.x8_1, title + ' \u2014 ' + subtitle));
    // Inline function 'kotlin.collections.map' call
    var this_0 = cur.n9_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var tmp0_iterator = this_0.n();
    while (tmp0_iterator.o()) {
      var item = tmp0_iterator.p();
      // Inline function 'com.seekzone.app.engine.GameEngine.finishMatch.<anonymous>' call
      var surv = (item.nd_1 ? !item.vc_1 : false) ? elapsed : coerceAtLeast_0(item.me_1, new Long(1000, 0));
      var survivalBonus = ((item.nd_1 ? !item.vc_1 : false) ? !item.wc_1.gg() : false) ? 200 : 0;
      var tmp0_score = item.kd_1 + survivalBonus | 0;
      var tmp$ret$0 = item.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp0_score, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, surv);
      destination.k(tmp$ret$0);
    }
    var finalPlayers = destination;
    var tmp = MatchPhase_ENDED_getInstance();
    var tmp_0 = emptyList();
    // Inline function 'kotlin.Long.plus' call
    var tmp$ret$3 = cur.ea_1.f5(toLong(1));
    return cur.eh(VOID, VOID, tmp, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, finalPlayers, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_0, VOID, VOID, VOID, title, subtitle, true, tmp$ret$3);
  }
  function canTagTarget($this, hunter, target, mode) {
    switch (mode.v5_1) {
      case 3:
        return !hunter.wc_1.equals(target.wc_1);
      case 2:
        return (hunter.wc_1.equals(PlayerRole_ZOMBIE_getInstance()) ? true : hunter.wc_1.equals(PlayerRole_PATIENT_ZERO_getInstance())) ? target.wc_1.equals(PlayerRole_SURVIVOR_getInstance()) : false;
      case 6:
        return hunter.wc_1.equals(PlayerRole_BOMB_CARRIER_getInstance());
      case 4:
        return hunter.fe_1 === target.pc_1;
      case 7:
        return hunter.wc_1.equals(PlayerRole_DETECTIVE_getInstance()) ? target.wc_1.equals(PlayerRole_MR_X_getInstance()) : false;
      case 8:
        return hunter.wc_1.equals(PlayerRole_SEEKER_getInstance()) ? target.wc_1.equals(PlayerRole_SARDINE_HIDER_getInstance()) : false;
      case 9:
        return hunter.wc_1.equals(PlayerRole_MURDERER_getInstance()) ? !target.wc_1.equals(PlayerRole_MURDERER_getInstance()) : false;
      default:
        return hunter.wc_1.gg() ? !target.wc_1.gg() : false;
    }
  }
  function assignRoles($this, players, cfg) {
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var tmp0_iterator = players.n();
    while (tmp0_iterator.o()) {
      var element = tmp0_iterator.p();
      // Inline function 'com.seekzone.app.engine.GameEngine.assignRoles.<anonymous>' call
      if (!element.vc_1) {
        destination.k(element);
      }
    }
    var nonSpec = destination;
    var shuffled_0 = shuffled(nonSpec);
    // Inline function 'kotlin.math.max' call
    var b = nonSpec.s() - 1 | 0;
    var tmp$ret$3 = Math.max(1, b);
    var seekerTarget = coerceIn(cfg.za_1, 1, tmp$ret$3);
    var tmp;
    switch (cfg.ha_1.v5_1) {
      case 0:
      case 1:
      case 5:
        var seekersAssigned = 0;
        // Inline function 'kotlin.let' call

        // Inline function 'kotlin.collections.map' call

        // Inline function 'kotlin.collections.map' call

        // Inline function 'kotlin.collections.mapTo' call

        var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(nonSpec, 10));
        var tmp0_iterator_0 = nonSpec.n();
        while (tmp0_iterator_0.o()) {
          var item = tmp0_iterator_0.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.assignRoles.<anonymous>' call
          var tmp_0;
          if (equals(item.xc_1, PlayerRole_SEEKER_getInstance())) {
            seekersAssigned = seekersAssigned + 1 | 0;
            tmp_0 = PlayerRole_SEEKER_getInstance();
          } else if (equals(item.xc_1, PlayerRole_HIDER_getInstance())) {
            tmp_0 = PlayerRole_HIDER_getInstance();
          } else {
            tmp_0 = null;
          }
          var role = tmp_0;
          var tmp$ret$4 = to(item, role);
          destination_0.k(tmp$ret$4);
        }

        // Inline function 'kotlin.collections.mapTo' call

        var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_0, 10));
        var tmp0_iterator_1 = destination_0.n();
        while (tmp0_iterator_1.o()) {
          var item_0 = tmp0_iterator_1.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.assignRoles.<anonymous>' call
          var p = item_0.b5();
          var pre = item_0.c5();
          var tmp_1;
          if (!(pre == null)) {
            tmp_1 = p.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, pre);
          } else {
            var tmp_2;
            if (seekersAssigned < seekerTarget) {
              var tmp_3;
              var tmp$ret$8;
              $l$block: {
                // Inline function 'kotlin.collections.indexOfFirst' call
                var index = 0;
                var tmp0_iterator_2 = shuffled_0.n();
                while (tmp0_iterator_2.o()) {
                  var item_1 = tmp0_iterator_2.p();
                  // Inline function 'com.seekzone.app.engine.GameEngine.assignRoles.<anonymous>.<anonymous>' call
                  if (item_1.pc_1 === p.pc_1) {
                    tmp$ret$8 = index;
                    break $l$block;
                  }
                  index = index + 1 | 0;
                }
                tmp$ret$8 = -1;
              }
              if (tmp$ret$8 < seekerTarget) {
                tmp_3 = true;
              } else {
                tmp_3 = nonSpec.s() === 1;
              }
              tmp_2 = tmp_3;
            } else {
              tmp_2 = false;
            }
            var assignSeeker = tmp_2;
            var tmp_4;
            if (assignSeeker) {
              seekersAssigned = seekersAssigned + 1 | 0;
              tmp_4 = p.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, PlayerRole_SEEKER_getInstance());
            } else {
              tmp_4 = p.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, PlayerRole_HIDER_getInstance());
            }
            tmp_1 = tmp_4;
          }
          var tmp$ret$9 = tmp_1;
          destination_1.k(tmp$ret$9);
        }

        // Inline function 'kotlin.contracts.contract' call

        // Inline function 'com.seekzone.app.engine.GameEngine.assignRoles.<anonymous>' call

        var tmp_5;
        var tmp_6;
        var tmp$ret$12;
        $l$block_1: {
          // Inline function 'kotlin.collections.none' call
          var tmp_7;
          if (isInterface(destination_1, Collection)) {
            tmp_7 = destination_1.v();
          } else {
            tmp_7 = false;
          }
          if (tmp_7) {
            tmp$ret$12 = true;
            break $l$block_1;
          }
          var tmp0_iterator_3 = destination_1.n();
          while (tmp0_iterator_3.o()) {
            var element_0 = tmp0_iterator_3.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.assignRoles.<anonymous>.<anonymous>' call
            if (element_0.wc_1.equals(PlayerRole_SEEKER_getInstance())) {
              tmp$ret$12 = false;
              break $l$block_1;
            }
          }
          tmp$ret$12 = true;
        }

        if (tmp$ret$12) {
          tmp_6 = destination_1.s() > 1;
        } else {
          tmp_6 = false;
        }

        if (tmp_6) {
          // Inline function 'kotlin.takeIf' call
          var tmp$ret$15;
          $l$block_2: {
            // Inline function 'kotlin.collections.indexOfLast' call
            var iterator = destination_1.p1(destination_1.s());
            while (iterator.i1()) {
              // Inline function 'com.seekzone.app.engine.GameEngine.assignRoles.<anonymous>.<anonymous>' call
              if (iterator.k1().uc_1) {
                tmp$ret$15 = iterator.j1();
                break $l$block_2;
              }
            }
            tmp$ret$15 = -1;
          }
          var this_0 = tmp$ret$15;
          // Inline function 'kotlin.contracts.contract' call
          var tmp_8;
          // Inline function 'com.seekzone.app.engine.GameEngine.assignRoles.<anonymous>.<anonymous>' call
          if (this_0 >= 0) {
            tmp_8 = this_0;
          } else {
            tmp_8 = null;
          }
          var tmp0_elvis_lhs = tmp_8;
          var idx = tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs;
          // Inline function 'kotlin.collections.mapIndexed' call
          // Inline function 'kotlin.collections.mapIndexedTo' call
          var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_1, 10));
          var index_0 = 0;
          var tmp0_iterator_4 = destination_1.n();
          while (tmp0_iterator_4.o()) {
            var item_2 = tmp0_iterator_4.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.assignRoles.<anonymous>.<anonymous>' call
            var tmp1 = index_0;
            index_0 = tmp1 + 1 | 0;
            var tmp$ret$18 = checkIndexOverflow(tmp1) === idx ? item_2.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, PlayerRole_SEEKER_getInstance()) : item_2;
            destination_2.k(tmp$ret$18);
          }
          tmp_5 = destination_2;
        } else {
          tmp_5 = destination_1;
        }

        tmp = tmp_5;
        break;
      case 2:
        var tmp$ret$24;
        $l$block_3: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_5 = nonSpec.n();
          while (tmp0_iterator_5.o()) {
            var element_1 = tmp0_iterator_5.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.assignRoles.<anonymous>' call
            if (equals(element_1.xc_1, PlayerRole_PATIENT_ZERO_getInstance()) ? true : equals(element_1.xc_1, PlayerRole_SEEKER_getInstance())) {
              tmp$ret$24 = element_1;
              break $l$block_3;
            }
          }
          tmp$ret$24 = null;
        }

        var tmp1_safe_receiver = tmp$ret$24;
        var tmp3_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.pc_1;
        var tmp_9;
        if (tmp3_elvis_lhs == null) {
          var tmp2_safe_receiver = firstOrNull(shuffled_0);
          tmp_9 = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.pc_1;
        } else {
          tmp_9 = tmp3_elvis_lhs;
        }

        var zeroId = tmp_9;
        // Inline function 'kotlin.collections.map' call

        // Inline function 'kotlin.collections.mapTo' call

        var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(nonSpec, 10));
        var tmp0_iterator_6 = nonSpec.n();
        while (tmp0_iterator_6.o()) {
          var item_3 = tmp0_iterator_6.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.assignRoles.<anonymous>' call
          var tmp$ret$25 = item_3.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, item_3.pc_1 === zeroId ? PlayerRole_PATIENT_ZERO_getInstance() : PlayerRole_SURVIVOR_getInstance());
          destination_3.k(tmp$ret$25);
        }

        tmp = destination_3;
        break;
      case 3:
        // Inline function 'kotlin.collections.mapIndexed' call

        // Inline function 'kotlin.collections.mapIndexedTo' call

        var destination_4 = ArrayList_init_$Create$_0(collectionSizeOrDefault(nonSpec, 10));
        var index_1 = 0;
        var tmp0_iterator_7 = nonSpec.n();
        while (tmp0_iterator_7.o()) {
          var item_4 = tmp0_iterator_7.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.assignRoles.<anonymous>' call
          var tmp1_0 = index_1;
          index_1 = tmp1_0 + 1 | 0;
          var idx_0 = checkIndexOverflow(tmp1_0);
          var tmp_10;
          if (equals(item_4.xc_1, PlayerRole_RED_TEAM_getInstance()) ? true : equals(item_4.xc_1, PlayerRole_BLUE_TEAM_getInstance())) {
            tmp_10 = item_4.xc_1;
          } else if ((idx_0 % 2 | 0) === 0) {
            tmp_10 = PlayerRole_RED_TEAM_getInstance();
          } else {
            tmp_10 = PlayerRole_BLUE_TEAM_getInstance();
          }
          var role_0 = tmp_10;
          var tmp$ret$28 = item_4.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, role_0);
          destination_4.k(tmp$ret$28);
        }

        tmp = destination_4;
        break;
      case 4:
        // Inline function 'kotlin.collections.map' call

        // Inline function 'kotlin.collections.mapTo' call

        var destination_5 = ArrayList_init_$Create$_0(collectionSizeOrDefault(nonSpec, 10));
        var tmp0_iterator_8 = nonSpec.n();
        while (tmp0_iterator_8.o()) {
          var item_5 = tmp0_iterator_8.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.assignRoles.<anonymous>' call
          var tmp$ret$31 = item_5.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, PlayerRole_ASSASSIN_getInstance());
          destination_5.k(tmp$ret$31);
        }

        tmp = destination_5;
        break;
      case 6:
        var tmp4_safe_receiver = firstOrNull(shuffled_0);
        var carrierId = tmp4_safe_receiver == null ? null : tmp4_safe_receiver.pc_1;
        // Inline function 'kotlin.collections.map' call

        // Inline function 'kotlin.collections.mapTo' call

        var destination_6 = ArrayList_init_$Create$_0(collectionSizeOrDefault(nonSpec, 10));
        var tmp0_iterator_9 = nonSpec.n();
        while (tmp0_iterator_9.o()) {
          var item_6 = tmp0_iterator_9.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.assignRoles.<anonymous>' call
          var tmp$ret$34 = item_6.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, item_6.pc_1 === carrierId ? PlayerRole_BOMB_CARRIER_getInstance() : PlayerRole_SURVIVOR_getInstance());
          destination_6.k(tmp$ret$34);
        }

        tmp = destination_6;
        break;
      case 7:
        var tmp$ret$38;
        $l$block_4: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_10 = nonSpec.n();
          while (tmp0_iterator_10.o()) {
            var element_2 = tmp0_iterator_10.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.assignRoles.<anonymous>' call
            if (equals(element_2.xc_1, PlayerRole_MR_X_getInstance()) ? true : equals(element_2.xc_1, PlayerRole_HIDER_getInstance())) {
              tmp$ret$38 = element_2;
              break $l$block_4;
            }
          }
          tmp$ret$38 = null;
        }

        var tmp5_safe_receiver = tmp$ret$38;
        var tmp7_elvis_lhs = tmp5_safe_receiver == null ? null : tmp5_safe_receiver.pc_1;
        var tmp_11;
        if (tmp7_elvis_lhs == null) {
          var tmp6_safe_receiver = firstOrNull(shuffled_0);
          tmp_11 = tmp6_safe_receiver == null ? null : tmp6_safe_receiver.pc_1;
        } else {
          tmp_11 = tmp7_elvis_lhs;
        }

        var mrXId = tmp_11;
        // Inline function 'kotlin.collections.map' call

        // Inline function 'kotlin.collections.mapTo' call

        var destination_7 = ArrayList_init_$Create$_0(collectionSizeOrDefault(nonSpec, 10));
        var tmp0_iterator_11 = nonSpec.n();
        while (tmp0_iterator_11.o()) {
          var item_7 = tmp0_iterator_11.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.assignRoles.<anonymous>' call
          var tmp$ret$39 = item_7.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, item_7.pc_1 === mrXId ? PlayerRole_MR_X_getInstance() : PlayerRole_DETECTIVE_getInstance());
          destination_7.k(tmp$ret$39);
        }

        tmp = destination_7;
        break;
      case 8:
        var tmp$ret$43;
        $l$block_5: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_12 = nonSpec.n();
          while (tmp0_iterator_12.o()) {
            var element_3 = tmp0_iterator_12.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.assignRoles.<anonymous>' call
            if (equals(element_3.xc_1, PlayerRole_SARDINE_HIDER_getInstance()) ? true : equals(element_3.xc_1, PlayerRole_HIDER_getInstance())) {
              tmp$ret$43 = element_3;
              break $l$block_5;
            }
          }
          tmp$ret$43 = null;
        }

        var tmp8_safe_receiver = tmp$ret$43;
        var tmp10_elvis_lhs = tmp8_safe_receiver == null ? null : tmp8_safe_receiver.pc_1;
        var tmp_12;
        if (tmp10_elvis_lhs == null) {
          var tmp9_safe_receiver = firstOrNull(shuffled_0);
          tmp_12 = tmp9_safe_receiver == null ? null : tmp9_safe_receiver.pc_1;
        } else {
          tmp_12 = tmp10_elvis_lhs;
        }

        var hiderId = tmp_12;
        // Inline function 'kotlin.collections.map' call

        // Inline function 'kotlin.collections.mapTo' call

        var destination_8 = ArrayList_init_$Create$_0(collectionSizeOrDefault(nonSpec, 10));
        var tmp0_iterator_13 = nonSpec.n();
        while (tmp0_iterator_13.o()) {
          var item_8 = tmp0_iterator_13.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.assignRoles.<anonymous>' call
          var tmp$ret$44 = item_8.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, item_8.pc_1 === hiderId ? PlayerRole_SARDINE_HIDER_getInstance() : PlayerRole_SEEKER_getInstance());
          destination_8.k(tmp$ret$44);
        }

        tmp = destination_8;
        break;
      case 9:
        var tmp11_safe_receiver = firstOrNull(shuffled_0);
        var murdererId = tmp11_safe_receiver == null ? null : tmp11_safe_receiver.pc_1;
        var tmp12_safe_receiver = getOrNull(shuffled_0, 1);
        var sheriffId = tmp12_safe_receiver == null ? null : tmp12_safe_receiver.pc_1;
        // Inline function 'kotlin.collections.map' call

        // Inline function 'kotlin.collections.mapTo' call

        var destination_9 = ArrayList_init_$Create$_0(collectionSizeOrDefault(nonSpec, 10));
        var tmp0_iterator_14 = nonSpec.n();
        while (tmp0_iterator_14.o()) {
          var item_9 = tmp0_iterator_14.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.assignRoles.<anonymous>' call
          var tmp0_subject = item_9.pc_1;
          var role_1 = tmp0_subject === murdererId ? PlayerRole_MURDERER_getInstance() : tmp0_subject === sheriffId ? PlayerRole_SHERIFF_getInstance() : PlayerRole_INNOCENT_getInstance();
          var tmp$ret$47 = item_9.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, role_1);
          destination_9.k(tmp$ret$47);
        }

        tmp = destination_9;
        break;
      case 10:
        // Inline function 'kotlin.collections.map' call

        // Inline function 'kotlin.collections.mapTo' call

        var destination_10 = ArrayList_init_$Create$_0(collectionSizeOrDefault(nonSpec, 10));
        var tmp0_iterator_15 = nonSpec.n();
        while (tmp0_iterator_15.o()) {
          var item_10 = tmp0_iterator_15.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.assignRoles.<anonymous>' call
          var tmp$ret$50 = item_10.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, PlayerRole_SURVIVOR_getInstance());
          destination_10.k(tmp$ret$50);
        }

        tmp = destination_10;
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    var assignedNonSpec = tmp;
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_11 = ArrayList_init_$Create$();
    var tmp0_iterator_16 = players.n();
    while (tmp0_iterator_16.o()) {
      var element_4 = tmp0_iterator_16.p();
      // Inline function 'com.seekzone.app.engine.GameEngine.assignRoles.<anonymous>' call
      if (element_4.vc_1) {
        destination_11.k(element_4);
      }
    }
    // Inline function 'kotlin.collections.mapTo' call
    var destination_12 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_11, 10));
    var tmp0_iterator_17 = destination_11.n();
    while (tmp0_iterator_17.o()) {
      var item_11 = tmp0_iterator_17.p();
      // Inline function 'com.seekzone.app.engine.GameEngine.assignRoles.<anonymous>' call
      var tmp$ret$56 = item_11.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, PlayerRole_SPECTATOR_getInstance(), VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, false);
      destination_12.k(tmp$ret$56);
    }
    var specList = destination_12;
    return plus_1(assignedNonSpec, specList);
  }
  function assignAssassinChain($this, players) {
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var tmp0_iterator = players.n();
    while (tmp0_iterator.o()) {
      var element = tmp0_iterator.p();
      // Inline function 'com.seekzone.app.engine.GameEngine.assignAssassinChain.<anonymous>' call
      if (!element.vc_1) {
        destination.k(element);
      }
    }
    var active = destination;
    if (active.s() < 2)
      return players;
    var ring = shuffled(active);
    // Inline function 'kotlin.collections.mutableMapOf' call
    var targetMap = LinkedHashMap_init_$Create$();
    var inductionVariable = 0;
    var last = ring.s() - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var next = ring.z((i + 1 | 0) % ring.s() | 0);
        // Inline function 'kotlin.collections.set' call
        var key = ring.z(i).pc_1;
        var value = next.pc_1;
        targetMap.x1(key, value);
      }
       while (inductionVariable <= last);
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(players, 10));
    var tmp0_iterator_0 = players.n();
    while (tmp0_iterator_0.o()) {
      var item = tmp0_iterator_0.p();
      // Inline function 'com.seekzone.app.engine.GameEngine.assignAssassinChain.<anonymous>' call
      var tmp$ret$4 = item.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, targetMap.f2(item.pc_1));
      destination_0.k(tmp$ret$4);
    }
    return destination_0;
  }
  function buildCtfFlags($this, cfg) {
    var dist = coerceAtLeast(cfg.na_1 * 0.55, 35.0);
    var redBase = GeoMath_instance.af(cfg.ja_1, cfg.ka_1, 270.0, dist);
    var blueBase = GeoMath_instance.af(cfg.ja_1, cfg.ka_1, 90.0, dist);
    return listOf([new FlagState('RED', redBase.jf_1, redBase.kf_1, redBase.jf_1, redBase.kf_1), new FlagState('BLUE', blueBase.jf_1, blueBase.kf_1, blueBase.jf_1, blueBase.kf_1)]);
  }
  function buildMurderTasks($this, cfg) {
    var titles = listOf(['Scan Security Cam', 'Inspect Footprint', 'Decrypt Radio Log', 'Check Power Box', 'Collect Fiber Sample', 'Verify Keycard']);
    // Inline function 'kotlin.collections.map' call
    var this_0 = until(0, coerceIn(cfg.nc_1, 3, 6));
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var tmp0_iterator = this_0.n();
    while (tmp0_iterator.o()) {
      var item = tmp0_iterator.p();
      // Inline function 'com.seekzone.app.engine.GameEngine.buildMurderTasks.<anonymous>' call
      var pt = randomPointInInitialZone($this, cfg, 0.72);
      var tmp$ret$0 = new GpsTaskNode(VOID, titles.z(item % titles.s() | 0), pt.jf_1, pt.kf_1);
      destination.k(tmp$ret$0);
    }
    return destination;
  }
  function resolveInitialCenter($this, cfg) {
    var tmp;
    if (cfg.la_1.equals(ZoneShape_CUSTOM_AREA_getInstance()) ? cfg.ma_1.s() >= 3 : false) {
      tmp = GeoMath_instance.bj(cfg.ma_1).z4_1;
    } else {
      tmp = new LatLon(cfg.ja_1, cfg.ka_1);
    }
    return tmp;
  }
  function randomPointInInitialZone($this, cfg, radiusScale) {
    var tmp;
    if (cfg.la_1.equals(ZoneShape_CUSTOM_AREA_getInstance()) ? cfg.ma_1.s() >= 3 : false) {
      var center = resolveInitialCenter($this, cfg);
      tmp = GeoMath_instance.cj(cfg.ma_1, center);
    } else {
      tmp = GeoMath_instance.ig(cfg.ja_1, cfg.ka_1, cfg.na_1 * radiusScale);
    }
    return tmp;
  }
  function computeNextShrinkCenter($this, cfg, fromStage, fromCenter, fromRadiusMeters, targetRadiusMeters) {
    var hasCustom = cfg.la_1.equals(ZoneShape_CUSTOM_AREA_getInstance()) ? cfg.ma_1.s() >= 3 : false;
    if (fromStage === 1 ? hasCustom : false) {
      var interiorCenter = GeoMath_instance.bj(cfg.ma_1).z4_1;
      var tmp;
      if (cfg.ua_1.equals(ZoneShiftMode_RANDOM_getInstance())) {
        tmp = GeoMath_instance.dj(cfg.ma_1, targetRadiusMeters, interiorCenter);
      } else {
        tmp = interiorCenter;
      }
      return tmp;
    }
    var maxShiftDist = coerceAtLeast(fromRadiusMeters - targetRadiusMeters, 0.0);
    if (!cfg.ua_1.equals(ZoneShiftMode_RANDOM_getInstance()) ? true : maxShiftDist <= 4.0) {
      return fromCenter;
    }
    // Inline function 'kotlin.repeat' call
    // Inline function 'kotlin.contracts.contract' call
    var inductionVariable = 0;
    if (inductionVariable < 20)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'com.seekzone.app.engine.GameEngine.computeNextShrinkCenter.<anonymous>' call
        var cand = GeoMath_instance.ig(fromCenter.jf_1, fromCenter.kf_1, maxShiftDist * 0.72);
        if (!hasCustom ? true : GeoMath_instance.lf(cand.jf_1, cand.kf_1, cfg.ma_1)) {
          return cand;
        }
      }
       while (inductionVariable < 20);
    return fromCenter;
  }
  function computeStageRadius($this, cfg, stage) {
    return cfg.ej(stage);
  }
  function updateCost($this, players, playerId, credits, cooldowns) {
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(players, 10));
    var tmp0_iterator = players.n();
    while (tmp0_iterator.o()) {
      var item = tmp0_iterator.p();
      // Inline function 'com.seekzone.app.engine.GameEngine.updateCost.<anonymous>' call
      var tmp$ret$0 = item.pc_1 === playerId ? item.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, credits, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, cooldowns) : item;
      destination.k(tmp$ret$0);
    }
    return destination;
  }
  function pushAlert($this, list, title, msg, urgent, now) {
    return takeLast(plus(list, new AlertBanner(VOID, title, msg, urgent, now)), 6);
  }
  function Companion() {
  }
  protoOf(Companion).fj = function () {
    return Default_getInstance().m7(1000, 9999).toString();
  };
  var Companion_instance_0;
  function Companion_getInstance() {
    return Companion_instance_0;
  }
  function GameEngine() {
    this.fh_1 = new MatchState();
    var tmp = this;
    // Inline function 'kotlin.collections.mutableListOf' call
    tmp.gh_1 = ArrayList_init_$Create$();
    var tmp_0 = this;
    // Inline function 'kotlin.collections.mutableListOf' call
    tmp_0.hh_1 = ArrayList_init_$Create$();
    var tmp_1 = this;
    // Inline function 'kotlin.collections.mutableListOf' call
    tmp_1.ih_1 = ArrayList_init_$Create$();
    var tmp_2 = this;
    // Inline function 'kotlin.collections.mutableMapOf' call
    tmp_2.jh_1 = LinkedHashMap_init_$Create$();
    this.kh_1 = new Long(0, 0);
    this.lh_1 = new Long(0, 0);
    this.mh_1 = new Long(0, 0);
    this.nh_1 = new Long(0, 0);
    this.oh_1 = new Long(0, 0);
    this.ph_1 = new Long(0, 0);
    this.qh_1 = new Long(0, 0);
    this.rh_1 = new Long(0, 0);
    var tmp_3 = this;
    // Inline function 'kotlin.collections.mutableMapOf' call
    tmp_3.sh_1 = LinkedHashMap_init_$Create$();
  }
  protoOf(GameEngine).gj = function () {
    return this.fh_1;
  };
  protoOf(GameEngine).hj = function (host, config) {
    this.gh_1.q();
    this.hh_1.q();
    this.ih_1.q();
    this.jh_1.q();
    // Inline function 'kotlin.text.ifBlank' call
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.text.trim' call
    var this_0 = config.fa_1;
    // Inline function 'kotlin.js.asDynamic' call
    var this_1 = toString(trim(isCharSequence(this_0) ? this_0 : THROW_CCE())).toUpperCase();
    var tmp;
    if (isBlank(this_1)) {
      // Inline function 'com.seekzone.app.engine.GameEngine.createNewLobby.<anonymous>' call
      tmp = Companion_instance_0.fj();
    } else {
      tmp = this_1;
    }
    var zoneCode = tmp;
    var cleanCfg = config.ij(zoneCode);
    var seedCredits = cleanCfg.vb_1.equals(CreditsMode_FIXED_getInstance()) ? cleanCfg.yb_1 : 0;
    var initialCenter = resolveInitialCenter(this, cleanCfg);
    var stage2Radius = computeStageRadius(this, cleanCfg, 2);
    var nextCenter = computeNextShrinkCenter(this, cleanCfg, 1, initialCenter, cleanCfg.na_1, stage2Radius);
    var tmp0_preferredRole = PlayerRole_SEEKER_getInstance();
    var tmp1_lat = initialCenter.jf_1;
    var tmp2_lon = initialCenter.kf_1;
    var tmp3_lastPingLat = initialCenter.jf_1;
    var tmp4_lastPingLon = initialCenter.kf_1;
    var tmp5_pingCircleLat = initialCenter.jf_1;
    var tmp6_pingCircleLon = initialCenter.kf_1;
    var tmp7_pingCircleRadiusMeters = cleanCfg.ob_1;
    var initialHost = host.dh(VOID, VOID, VOID, VOID, true, VOID, VOID, VOID, tmp0_preferredRole, tmp1_lat, tmp2_lon, VOID, tmp3_lastPingLat, tmp4_lastPingLon, tmp5_pingCircleLat, tmp6_pingCircleLon, tmp7_pingCircleRadiusMeters, VOID, VOID, seedCredits);
    this.fh_1 = new MatchState(Companion_instance_1.jj().toString(), cleanCfg, MatchPhase_LOBBY_getInstance(), VOID, VOID, VOID, VOID, VOID, VOID, initialCenter.jf_1, initialCenter.kf_1, cleanCfg.na_1, nextCenter.jf_1, nextCenter.kf_1, stage2Radius, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, listOf_0(initialHost), VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, new Long(1, 0));
    return this.fh_1;
  };
  protoOf(GameEngine).kj = function (newConfig) {
    if (!this.fh_1.o8_1.equals(MatchPhase_LOBBY_getInstance()))
      return this.fh_1;
    var seedCredits = newConfig.vb_1.equals(CreditsMode_FIXED_getInstance()) ? newConfig.yb_1 : 0;
    var initialCenter = resolveInitialCenter(this, newConfig);
    var stage2Radius = computeStageRadius(this, newConfig, 2);
    var nextCenter = computeNextShrinkCenter(this, newConfig, 1, initialCenter, newConfig.na_1, stage2Radius);
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.fh_1.n9_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var tmp0_iterator = this_0.n();
    while (tmp0_iterator.o()) {
      var item = tmp0_iterator.p();
      // Inline function 'com.seekzone.app.engine.GameEngine.updateConfig.<anonymous>' call
      var tmp0_pingCircleRadiusMeters = newConfig.ob_1;
      var tmp$ret$0 = item.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp0_pingCircleRadiusMeters, VOID, VOID, seedCredits);
      destination.k(tmp$ret$0);
    }
    var updatedPlayers = destination;
    var tmp = this;
    var tmp_0 = this.fh_1;
    // Inline function 'kotlin.Long.plus' call
    var tmp$ret$3 = this.fh_1.ea_1.f5(toLong(1));
    tmp.fh_1 = tmp_0.eh(VOID, newConfig, VOID, VOID, VOID, VOID, VOID, VOID, VOID, initialCenter.jf_1, initialCenter.kf_1, newConfig.na_1, nextCenter.jf_1, nextCenter.kf_1, stage2Radius, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, updatedPlayers, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp$ret$3);
    return this.fh_1;
  };
  protoOf(GameEngine).lj = function (preferredRole) {
    if (!this.fh_1.o8_1.equals(MatchPhase_LOBBY_getInstance()))
      return this.fh_1;
    var cfg = this.fh_1.n8_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.count' call
      var this_0 = this.fh_1.n9_1;
      var tmp;
      if (isInterface(this_0, Collection)) {
        tmp = this_0.v();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = 0;
        break $l$block;
      }
      var count = 0;
      var tmp0_iterator = this_0.n();
      while (tmp0_iterator.o()) {
        var element = tmp0_iterator.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.addBot.<anonymous>' call
        if (element.uc_1) {
          count = count + 1 | 0;
          checkCountOverflow(count);
        }
      }
      tmp$ret$0 = count;
    }
    var botIndex = tmp$ret$0 + 1 | 0;
    var colors = listOf([new Long(-13058568, 0), new Long(-680437, 0), new Long(-5745161, 0), new Long(-50384, 0), new Long(-16718475, 0), new Long(-290244, 0)]);
    var spawn = randomPointInInitialZone(this, cfg, 0.45);
    var seedCredits = cfg.vb_1.equals(CreditsMode_FIXED_getInstance()) ? cfg.yb_1 : 0;
    var names = listOf(['Apex', 'Echo', 'Ghost', 'Nova', 'Blitz', 'Viper', 'Pulse', 'Raven', 'Kilo', 'Orion', 'Lynx', 'Rook', 'Dusk', 'Volt', 'Fang']);
    var tmp_0 = 'BOT-' + botIndex + '-' + take(Companion_instance_1.jj().toString(), 4);
    // Inline function 'kotlin.collections.getOrElse' call
    var index = botIndex - 1 | 0;
    var tmp_1;
    if (index >= 0 ? index <= get_lastIndex(names) : false) {
      tmp_1 = names.z(index);
    } else {
      // Inline function 'com.seekzone.app.engine.GameEngine.addBot.<anonymous>' call
      tmp_1 = 'Unit' + botIndex;
    }
    var tmp$ret$3 = tmp_1;
    var bot = new PlayerState(tmp_0, 'Bot-' + tmp$ret$3, colors.z(botIndex % colors.s() | 0), fmt('%04d', [1000 + (imul(botIndex, 137) % 8999 | 0) | 0]), VOID, true, VOID, VOID, preferredRole, spawn.jf_1, spawn.kf_1, VOID, spawn.jf_1, spawn.kf_1, spawn.jf_1, spawn.kf_1, cfg.ob_1, VOID, VOID, seedCredits);
    var tmp_2 = this;
    var tmp_3 = this.fh_1;
    var tmp_4 = plus(this.fh_1.n9_1, bot);
    // Inline function 'kotlin.Long.plus' call
    var tmp$ret$4 = this.fh_1.ea_1.f5(toLong(1));
    tmp_2.fh_1 = tmp_3.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_4, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp$ret$4);
    return this.fh_1;
  };
  protoOf(GameEngine).mj = function (lat, lon) {
    var tmp = this;
    var tmp_0 = this.fh_1;
    var tmp_1 = new LatLon(lat, lon);
    // Inline function 'kotlin.Long.plus' call
    var tmp$ret$0 = this.fh_1.ea_1.f5(toLong(1));
    tmp.fh_1 = tmp_0.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_1, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp$ret$0);
    return this.fh_1;
  };
  protoOf(GameEngine).nj = function () {
    var cfg = this.fh_1.n8_1;
    var initialCenter = resolveInitialCenter(this, cfg);
    var stage2Radius = computeStageRadius(this, cfg, 2);
    var nextCenter = computeNextShrinkCenter(this, cfg, 1, initialCenter, cfg.na_1, stage2Radius);
    var seedCredits = cfg.vb_1.equals(CreditsMode_FIXED_getInstance()) ? cfg.yb_1 : 0;
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.fh_1.n9_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var tmp0_iterator = this_0.n();
    while (tmp0_iterator.o()) {
      var item = tmp0_iterator.p();
      // Inline function 'com.seekzone.app.engine.GameEngine.returnToLobbyForPlayAgain.<anonymous>' call
      var tmp0_isAlive = !item.vc_1;
      var tmp1_itemCooldowns = emptyMap();
      var tmp$ret$0 = item.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, seedCredits, 0, 0, VOID, VOID, tmp0_isAlive, false, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, 0, VOID, VOID, VOID, VOID, tmp1_itemCooldowns, null, new Long(0, 0));
      destination.k(tmp$ret$0);
    }
    var resetPlayers = destination;
    var tmp = this;
    var tmp_0 = this.fh_1;
    var tmp_1 = Companion_instance_1.jj().toString();
    var tmp_2 = MatchPhase_LOBBY_getInstance();
    var tmp_3 = new Long(0, 0);
    var tmp_4 = new Long(0, 0);
    var tmp_5 = new Long(0, 0);
    var tmp_6 = new Long(0, 0);
    var tmp_7 = new Long(0, 0);
    var tmp_8 = new Long(0, 0);
    var tmp_9 = new Long(0, 0);
    var tmp_10 = emptyList();
    var tmp_11 = emptyList();
    var tmp_12 = emptyList();
    var tmp_13 = emptyList();
    var tmp_14 = emptyList();
    // Inline function 'kotlin.Long.plus' call
    var tmp$ret$3 = this.fh_1.ea_1.f5(toLong(1));
    tmp.fh_1 = tmp_0.eh(tmp_1, VOID, tmp_2, tmp_3, tmp_4, tmp_5, tmp_6, 1, tmp_7, initialCenter.jf_1, initialCenter.kf_1, cfg.na_1, nextCenter.jf_1, nextCenter.kf_1, stage2Radius, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_8, tmp_9, VOID, null, resetPlayers, tmp_10, tmp_11, tmp_12, VOID, VOID, VOID, VOID, VOID, VOID, tmp_13, VOID, VOID, tmp_14, '', '', VOID, tmp$ret$3);
    return this.fh_1;
  };
  protoOf(GameEngine).oj = function (playerId, role) {
    var tmp = this;
    var tmp_0 = this.fh_1;
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.fh_1.n9_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var tmp0_iterator = this_0.n();
    while (tmp0_iterator.o()) {
      var item = tmp0_iterator.p();
      // Inline function 'com.seekzone.app.engine.GameEngine.setPreferredRole.<anonymous>' call
      var tmp$ret$0 = item.pc_1 === playerId ? item.dh(VOID, VOID, VOID, VOID, VOID, VOID, false, VOID, role) : item;
      destination.k(tmp$ret$0);
    }
    var tmp_1 = destination;
    // Inline function 'kotlin.Long.plus' call
    var tmp$ret$3 = this.fh_1.ea_1.f5(toLong(1));
    tmp.fh_1 = tmp_0.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_1, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp$ret$3);
    return this.fh_1;
  };
  protoOf(GameEngine).pj = function (playerId, spectator) {
    var tmp = this;
    var tmp_0 = this.fh_1;
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.fh_1.n9_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var tmp0_iterator = this_0.n();
    while (tmp0_iterator.o()) {
      var item = tmp0_iterator.p();
      // Inline function 'com.seekzone.app.engine.GameEngine.setSpectator.<anonymous>' call
      var tmp$ret$0 = item.pc_1 === playerId ? item.dh(VOID, VOID, VOID, VOID, VOID, VOID, spectator) : item;
      destination.k(tmp$ret$0);
    }
    var tmp_1 = destination;
    // Inline function 'kotlin.Long.plus' call
    var tmp$ret$3 = this.fh_1.ea_1.f5(toLong(1));
    tmp.fh_1 = tmp_0.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_1, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp$ret$3);
    return this.fh_1;
  };
  protoOf(GameEngine).qj = function (now) {
    var cfg = this.fh_1.n8_1;
    if (this.fh_1.n9_1.v())
      return this.fh_1;
    this.gh_1.q();
    this.hh_1.q();
    this.ih_1.q();
    this.jh_1.q();
    this.kh_1 = new Long(0, 0);
    this.lh_1 = now;
    this.mh_1 = now;
    this.oh_1 = new Long(0, 0);
    var initialCenter = resolveInitialCenter(this, cfg);
    var seedCredits = cfg.vb_1.equals(CreditsMode_FIXED_getInstance()) ? cfg.yb_1 : 0;
    // Inline function 'kotlin.collections.map' call
    var this_0 = assignRoles(this, this.fh_1.n9_1, cfg);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var tmp0_iterator = this_0.n();
    while (tmp0_iterator.o()) {
      var item = tmp0_iterator.p();
      // Inline function 'com.seekzone.app.engine.GameEngine.startMatch.<anonymous>' call
      var lat = item.yc_1 === 0.0 ? initialCenter.jf_1 : item.yc_1;
      var lon = item.zc_1 === 0.0 ? initialCenter.kf_1 : item.zc_1;
      var circle = GeoMath_instance.ch(lat, lon, cfg.ob_1);
      var tmp0_pingCircleLat = circle.jf_1;
      var tmp1_pingCircleLon = circle.kf_1;
      var tmp2_pingCircleRadiusMeters = cfg.ob_1;
      var tmp3_lastPingUpdatedAt = cfg.jb_1 ? now : new Long(0, 0);
      var tmp4_credits = cfg.tb_1 ? seedCredits : 0;
      var tmp5_isAlive = !item.vc_1;
      var tmp6_revealedClueIds = emptyList();
      var tmp7_itemCooldowns = emptyMap();
      var tmp$ret$0 = item.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, lat, lon, VOID, lat, lon, tmp0_pingCircleLat, tmp1_pingCircleLon, tmp2_pingCircleRadiusMeters, tmp3_lastPingUpdatedAt, VOID, tmp4_credits, 0, 0, 0.0, 9999.0, tmp5_isAlive, false, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, 0, null, VOID, 0, tmp6_revealedClueIds, tmp7_itemCooldowns, null, new Long(0, 0));
      destination.k(tmp$ret$0);
    }
    var assigned = destination;
    var withTargets = cfg.ha_1.equals(GameMode_ASSASSIN_getInstance()) ? assignAssassinChain(this, assigned) : assigned;
    var hidingMs = numberToLong(cfg.xa_1).g6(new Long(1000, 0));
    var matchMs = cfg.wa_1 ? new Long(28800000, 0) : numberToLong(cfg.va_1).g6(new Long(60000, 0));
    var activeStart = now.f5(hidingMs);
    var tmp;
    if (cfg.pa_1 > 1) {
      // Inline function 'kotlin.Long.div' call
      var this_1 = coerceAtLeast_0(matchMs.f6(numberToLong(cfg.ra_1).g6(new Long(1000, 0))), new Long(30000, 0));
      var other = coerceAtLeast_1(cfg.pa_1 - 1 | 0, 1);
      tmp = this_1.h6(toLong(other));
    } else {
      tmp = matchMs;
    }
    var stageDurMs = tmp;
    var flags = cfg.ha_1.equals(GameMode_CAPTURE_THE_FLAG_getInstance()) ? buildCtfFlags(this, cfg) : emptyList();
    var tasks = cfg.ha_1.equals(GameMode_MURDER_MYSTERY_getInstance()) ? buildMurderTasks(this, cfg) : emptyList();
    var tmp_0;
    if (cfg.ha_1.equals(GameMode_ZOMBIE_INFECTION_getInstance()) ? cfg.ec_1 : false) {
      var pt = randomPointInInitialZone(this, cfg, 0.55);
      tmp_0 = new CureZoneState(pt.jf_1, pt.kf_1, 35.0, 0, true);
    } else {
      tmp_0 = new CureZoneState();
    }
    var cureZone = tmp_0;
    var bombEnds = cfg.ha_1.equals(GameMode_BOMB_TAG_getInstance()) ? activeStart.f5(numberToLong(cfg.kc_1).g6(new Long(1000, 0))) : new Long(0, 0);
    var initialPhase = hidingMs.j5(new Long(0, 0)) > 0 ? MatchPhase_HIDING_getInstance() : MatchPhase_ACTIVE_getInstance();
    var rolesRevealed = !cfg.ya_1 ? true : initialPhase.equals(MatchPhase_ACTIVE_getInstance());
    var isCustomPolyStart = cfg.la_1.equals(ZoneShape_CUSTOM_AREA_getInstance()) ? cfg.ma_1.s() >= 3 : false;
    var stage2Radius = computeStageRadius(this, cfg, 2);
    var stage2Center = computeNextShrinkCenter(this, cfg, 1, initialCenter, cfg.na_1, stage2Radius);
    this.ih_1.k(new ZoneSnapshot(new Long(0, 0), initialCenter.jf_1, initialCenter.kf_1, cfg.na_1, 1, isCustomPolyStart));
    this.hh_1.k(new MatchEvent(new Long(0, 0), 'START', 'Host', null, initialCenter.jf_1, initialCenter.kf_1, cfg.na_1, cfg.ha_1.ti_1 + ' started in Zone ' + cfg.fa_1 + '!'));
    var firstPingTime = cfg.jb_1 ? activeStart : activeStart.f5(numberToLong(cfg.hb_1).g6(new Long(1000, 0)));
    var tmp_1;
    if (hidingMs.j5(new Long(0, 0)) > 0) {
      tmp_1 = cfg.ha_1.ti_1 + ' started! ' + cfg.xa_1 + 's prepare/hide phase.';
    } else {
      tmp_1 = cfg.ha_1.ti_1 + ' is LIVE! Stay inside the zone.';
    }
    var alertText = tmp_1;
    var tmp_2 = this;
    var tmp0_$this = this.fh_1;
    var tmp1_matchEndsAt = activeStart.f5(matchMs);
    var tmp2_nextShrinkAt = cfg.pa_1 > 1 ? activeStart.f5(stageDurMs) : new Long(0, 0);
    var tmp3_currentZoneLat = initialCenter.jf_1;
    var tmp4_currentZoneLon = initialCenter.kf_1;
    var tmp5_currentZoneRadiusMeters = cfg.na_1;
    var tmp6_nextZoneLat = stage2Center.jf_1;
    var tmp7_nextZoneLon = stage2Center.kf_1;
    var tmp8_lastPingWaveAt = (cfg.jb_1 ? initialPhase.equals(MatchPhase_ACTIVE_getInstance()) : false) ? now : new Long(0, 0);
    var tmp9_deployedObjects = emptyList();
    var tmp10_airdrops = emptyList();
    var tmp11_meteors = emptyList();
    var tmp12_activeDisputes = emptyList();
    var tmp13_alerts = listOf_0(new AlertBanner(VOID, 'Match Started', alertText, false, now));
    // Inline function 'kotlin.Long.plus' call
    var tmp14_sequence = this.fh_1.ea_1.f5(toLong(1));
    tmp_2.fh_1 = tmp0_$this.eh(VOID, VOID, initialPhase, new Long(0, 0), now, activeStart, tmp1_matchEndsAt, 1, tmp2_nextShrinkAt, tmp3_currentZoneLat, tmp4_currentZoneLon, tmp5_currentZoneRadiusMeters, tmp6_nextZoneLat, tmp7_nextZoneLon, stage2Radius, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, firstPingTime, tmp8_lastPingWaveAt, activeStart, null, withTargets, tmp9_deployedObjects, tmp10_airdrops, tmp11_meteors, tasks, flags, 0, 0, cureZone, bombEnds, tmp12_activeDisputes, VOID, VOID, tmp13_alerts, '', '', rolesRevealed, tmp14_sequence);
    recordTrackSample(this, this.fh_1, now);
    return this.fh_1;
  };
  protoOf(GameEngine).rj = function (intent, now) {
    switch (intent.yh_1) {
      case 'JOIN':
        var tmp$ret$0;
        $l$block_0: {
          // Inline function 'kotlin.collections.none' call
          var this_0 = this.fh_1.n9_1;
          var tmp;
          if (isInterface(this_0, Collection)) {
            tmp = this_0.v();
          } else {
            tmp = false;
          }
          if (tmp) {
            tmp$ret$0 = true;
            break $l$block_0;
          }
          var tmp0_iterator = this_0.n();
          while (tmp0_iterator.o()) {
            var element = tmp0_iterator.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            if (element.pc_1 === intent.uh_1) {
              tmp$ret$0 = false;
              break $l$block_0;
            }
          }
          tmp$ret$0 = true;
        }

        if (tmp$ret$0) {
          var lat = !(intent.zh_1 === 0.0) ? intent.zh_1 : this.fh_1.n8_1.ja_1;
          var lon = !(intent.ai_1 === 0.0) ? intent.ai_1 : this.fh_1.n8_1.ka_1;
          var seedCredits = this.fh_1.n8_1.vb_1.equals(CreditsMode_FIXED_getInstance()) ? this.fh_1.n8_1.yb_1 : 0;
          var tmp3_id = intent.uh_1;
          // Inline function 'kotlin.text.ifBlank' call
          var this_1 = intent.vh_1;
          var tmp_0;
          if (isBlank(this_1)) {
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            tmp_0 = 'Player';
          } else {
            tmp_0 = this_1;
          }
          var tmp4_name = tmp_0;
          var tmp5_avatarColor = intent.wh_1;
          var tmp6_tagPin = intent.xh_1;
          var tmp7_pingCircleRadiusMeters = this.fh_1.n8_1.ob_1;
          var tmp2_elvis_lhs = intent.fi_1;
          var tmp8_preferredRole = tmp2_elvis_lhs == null ? PlayerRole_HIDER_getInstance() : tmp2_elvis_lhs;
          var tmp_1;
          if (this.fh_1.o8_1.equals(MatchPhase_LOBBY_getInstance())) {
            var tmp1_elvis_lhs = intent.fi_1;
            tmp_1 = tmp1_elvis_lhs == null ? PlayerRole_HIDER_getInstance() : tmp1_elvis_lhs;
          } else {
            tmp_1 = PlayerRole_SPECTATOR_getInstance();
          }
          var tmp9_role = tmp_1;
          var tmp10_isAlive = this.fh_1.o8_1.equals(MatchPhase_LOBBY_getInstance());
          var tmp11_isSpectator = !this.fh_1.o8_1.equals(MatchPhase_LOBBY_getInstance());
          var newP = new PlayerState(tmp3_id, tmp4_name, tmp5_avatarColor, tmp6_tagPin, VOID, VOID, tmp11_isSpectator, tmp9_role, tmp8_preferredRole, lat, lon, VOID, lat, lon, lat, lon, tmp7_pingCircleRadiusMeters, VOID, VOID, seedCredits, VOID, VOID, VOID, VOID, tmp10_isAlive);
          var tmp_2 = this;
          var tmp_3 = this.fh_1;
          var tmp_4 = plus(this.fh_1.n9_1, newP);
          var tmp_5 = pushAlert(this, this.fh_1.aa_1, 'Player Joined', newP.qc_1 + ' entered Zone ' + this.fh_1.n8_1.fa_1, false, now);
          // Inline function 'kotlin.Long.plus' call
          var tmp$ret$4 = this.fh_1.ea_1.f5(toLong(1));
          tmp_2.fh_1 = tmp_3.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_4, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_5, VOID, VOID, VOID, tmp$ret$4);
        }

        break;
      case 'SET_ROLE':
        var tmp$ret$6;
        $l$block_1: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_0 = this.fh_1.n9_1.n();
          while (tmp0_iterator_0.o()) {
            var element_0 = tmp0_iterator_0.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            if (element_0.pc_1 === intent.uh_1) {
              tmp$ret$6 = element_0;
              break $l$block_1;
            }
          }
          tmp$ret$6 = null;
        }

        var sender = tmp$ret$6;
        if ((sender == null ? null : sender.tc_1) === true) {
          var tmp13_elvis_lhs = intent.ci_1;
          this.oj(tmp13_elvis_lhs == null ? intent.uh_1 : tmp13_elvis_lhs, intent.fi_1);
        } else {
          if (!this.fh_1.n8_1.ab_1) {
            this.oj(intent.uh_1, intent.fi_1);
          }
        }

        break;
      case 'SET_SPECTATOR':
        var tmp$ret$8;
        $l$block_2: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_1 = this.fh_1.n9_1.n();
          while (tmp0_iterator_1.o()) {
            var element_1 = tmp0_iterator_1.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            if (element_1.pc_1 === intent.uh_1) {
              tmp$ret$8 = element_1;
              break $l$block_2;
            }
          }
          tmp$ret$8 = null;
        }

        var sender_0 = tmp$ret$8;
        if ((sender_0 == null ? null : sender_0.tc_1) === true) {
          var tmp15_elvis_lhs = intent.ci_1;
          this.pj(tmp15_elvis_lhs == null ? intent.uh_1 : tmp15_elvis_lhs, intent.gi_1);
        } else {
          if (!this.fh_1.n8_1.ab_1) {
            this.pj(intent.uh_1, intent.gi_1);
          }
        }

        break;
      case 'LEAVE':
        var tmp_6 = this;
        var tmp_7 = this.fh_1;
        // Inline function 'kotlin.collections.filterNot' call

        // Inline function 'kotlin.collections.filterNotTo' call

        var this_2 = this.fh_1.n9_1;
        var destination = ArrayList_init_$Create$();
        var tmp0_iterator_2 = this_2.n();
        while (tmp0_iterator_2.o()) {
          var element_2 = tmp0_iterator_2.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
          if (!(element_2.pc_1 === intent.uh_1)) {
            destination.k(element_2);
          }
        }

        var tmp_8 = destination;
        var tmp_9 = pushAlert(this, this.fh_1.aa_1, 'Player Left', intent.vh_1 + ' left the zone.', false, now);
        // Inline function 'kotlin.Long.plus' call

        var tmp$ret$12 = this.fh_1.ea_1.f5(toLong(1));
        tmp_6.fh_1 = tmp_7.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_8, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_9, VOID, VOID, VOID, tmp$ret$12);
        break;
      case 'LOCATION':
        handleLocation(this, intent, now);
        break;
      case 'TAG':
        handleManualOrPinTag(this, intent, now);
        break;
      case 'DISPUTE_RESPOND':
        handleDisputeResponse(this, intent, now);
        break;
      case 'USE_ITEM':
        handleUseItem(this, intent, now);
        break;
      case 'THAW':
        handleThaw(this, intent, now);
        break;
      case 'TASK':
        handleMurderTask(this, intent, now);
        break;
      case 'ACCUSE':
        handleMurderAccusation(this, intent, now);
        break;
      case 'SELF_CAUGHT':
        handleSelfCaught(this, intent, now);
        break;
      case 'SET_MEETING_POINT':
        var tmp$ret$14;
        $l$block_3: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_3 = this.fh_1.n9_1.n();
          while (tmp0_iterator_3.o()) {
            var element_3 = tmp0_iterator_3.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            if (element_3.pc_1 === intent.uh_1) {
              tmp$ret$14 = element_3;
              break $l$block_3;
            }
          }
          tmp$ret$14 = null;
        }

        var sender_1 = tmp$ret$14;
        if ((sender_1 == null ? null : sender_1.tc_1) === true) {
          this.mj(intent.zh_1, intent.ai_1);
        }

        break;
      case 'CHAT':
        var tmp$ret$16;
        $l$block_4: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_4 = this.fh_1.n9_1.n();
          while (tmp0_iterator_4.o()) {
            var element_4 = tmp0_iterator_4.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            if (element_4.pc_1 === intent.uh_1) {
              tmp$ret$16 = element_4;
              break $l$block_4;
            }
          }
          tmp$ret$16 = null;
        }

        var sender_2 = tmp$ret$16;
        var tmp_10 = take(intent.hi_1, 180);
        var tmp18_elvis_lhs = sender_2 == null ? null : sender_2.wc_1;
        var msg = new ChatMessage(VOID, intent.uh_1, intent.vh_1, tmp_10, intent.gi_1, intent.ci_1, intent.di_1, tmp18_elvis_lhs == null ? PlayerRole_HIDER_getInstance() : tmp18_elvis_lhs, now);
        var tmp_11 = this;
        var tmp_12 = this.fh_1;
        var tmp_13 = takeLast(plus(this.fh_1.y9_1, msg), 60);
        // Inline function 'kotlin.Long.plus' call

        var tmp$ret$17 = this.fh_1.ea_1.f5(toLong(1));
        tmp_11.fh_1 = tmp_12.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_13, VOID, VOID, VOID, VOID, VOID, tmp$ret$17);
        break;
      case 'ADMIN_GIVE_COINS':
        var tmp$ret$19;
        $l$block_5: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_5 = this.fh_1.n9_1.n();
          while (tmp0_iterator_5.o()) {
            var element_5 = tmp0_iterator_5.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            if (element_5.pc_1 === intent.uh_1) {
              tmp$ret$19 = element_5;
              break $l$block_5;
            }
          }
          tmp$ret$19 = null;
        }

        var sender_3 = tmp$ret$19;
        var tmp_14;
        if ((sender_3 == null ? null : sender_3.tc_1) === true) {
          tmp_14 = true;
        } else {
          tmp_14 = intent.di_1 === '0907';
        }

        if (tmp_14) {
          var tmp20_elvis_lhs = toIntOrNull(intent.hi_1);
          var amount = tmp20_elvis_lhs == null ? 500 : tmp20_elvis_lhs;
          var targetId = intent.ci_1;
          var tmp_15 = this;
          var tmp_16 = this.fh_1;
          // Inline function 'kotlin.collections.map' call
          var this_3 = this.fh_1.n9_1;
          // Inline function 'kotlin.collections.mapTo' call
          var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
          var tmp0_iterator_6 = this_3.n();
          while (tmp0_iterator_6.o()) {
            var item = tmp0_iterator_6.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            var tmp$ret$20 = (targetId == null ? true : item.pc_1 === targetId) ? item.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, item.id_1 + amount | 0) : item;
            destination_0.k(tmp$ret$20);
          }
          var tmp_17 = destination_0;
          var tmp_18 = pushAlert(this, this.fh_1.aa_1, 'Admin Command', 'Granted +' + amount + ' Coins!', true, now);
          // Inline function 'kotlin.Long.plus' call
          var tmp$ret$23 = this.fh_1.ea_1.f5(toLong(1));
          tmp_15.fh_1 = tmp_16.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_17, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_18, VOID, VOID, VOID, tmp$ret$23);
        }

        break;
      case 'ADMIN_TELEPORT_ZONE':
        var tmp$ret$25;
        $l$block_6: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_7 = this.fh_1.n9_1.n();
          while (tmp0_iterator_7.o()) {
            var element_6 = tmp0_iterator_7.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            if (element_6.pc_1 === intent.uh_1) {
              tmp$ret$25 = element_6;
              break $l$block_6;
            }
          }
          tmp$ret$25 = null;
        }

        var sender_4 = tmp$ret$25;
        var tmp_19;
        if ((sender_4 == null ? null : sender_4.tc_1) === true) {
          tmp_19 = true;
        } else {
          tmp_19 = intent.di_1 === '0907';
        }

        if (tmp_19) {
          var targetLat = !(intent.zh_1 === 0.0) ? intent.zh_1 : this.fh_1.v8_1;
          var targetLon = !(intent.ai_1 === 0.0) ? intent.ai_1 : this.fh_1.w8_1;
          var tmp_20 = this;
          var tmp_21 = this.fh_1;
          var tmp_22 = pushAlert(this, this.fh_1.aa_1, 'Admin Teleport', 'Zone relocated to target!', true, now);
          // Inline function 'kotlin.Long.plus' call
          var tmp$ret$26 = this.fh_1.ea_1.f5(toLong(1));
          tmp_20.fh_1 = tmp_21.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, targetLat, targetLon, VOID, targetLat, targetLon, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_22, VOID, VOID, VOID, tmp$ret$26);
        }

        break;
      case 'ADMIN_ELIMINATE':
        var tmp$ret$28;
        $l$block_7: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_8 = this.fh_1.n9_1.n();
          while (tmp0_iterator_8.o()) {
            var element_7 = tmp0_iterator_8.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            if (element_7.pc_1 === intent.uh_1) {
              tmp$ret$28 = element_7;
              break $l$block_7;
            }
          }
          tmp$ret$28 = null;
        }

        var sender_5 = tmp$ret$28;
        var tmp_23;
        if ((sender_5 == null ? null : sender_5.tc_1) === true) {
          tmp_23 = true;
        } else {
          tmp_23 = intent.di_1 === '0907';
        }

        if (tmp_23) {
          var tmp$ret$30;
          $l$block_8: {
            // Inline function 'kotlin.collections.firstOrNull' call
            var tmp0_iterator_9 = this.fh_1.n9_1.n();
            while (tmp0_iterator_9.o()) {
              var element_8 = tmp0_iterator_9.p();
              // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
              if (element_8.pc_1 === intent.ci_1) {
                tmp$ret$30 = element_8;
                break $l$block_8;
              }
            }
            tmp$ret$30 = null;
          }
          var target = tmp$ret$30;
          if (!(target == null) ? target.nd_1 : false) {
            var tmp_24 = this;
            var tmp_25 = this.fh_1;
            // Inline function 'kotlin.collections.map' call
            var this_4 = this.fh_1.n9_1;
            // Inline function 'kotlin.collections.mapTo' call
            var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_4, 10));
            var tmp0_iterator_10 = this_4.n();
            while (tmp0_iterator_10.o()) {
              var item_0 = tmp0_iterator_10.p();
              // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
              var tmp_26;
              if (item_0.pc_1 === target.pc_1) {
                var tmp0_role = PlayerRole_ELIMINATED_getInstance();
                tmp_26 = item_0.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp0_role, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, false, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, now);
              } else {
                tmp_26 = item_0;
              }
              var tmp$ret$31 = tmp_26;
              destination_1.k(tmp$ret$31);
            }
            var tmp_27 = destination_1;
            var tmp_28 = pushAlert(this, this.fh_1.aa_1, 'Admin Command', target.qc_1 + ' eliminated by Admin!', true, now);
            // Inline function 'kotlin.Long.plus' call
            var tmp$ret$34 = this.fh_1.ea_1.f5(toLong(1));
            tmp_24.fh_1 = tmp_25.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_27, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_28, VOID, VOID, VOID, tmp$ret$34);
            this.fh_1 = evaluateWinConditions(this, this.fh_1, now);
          }
        }

        break;
      case 'ADMIN_REVIVE':
        var tmp$ret$36;
        $l$block_9: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_11 = this.fh_1.n9_1.n();
          while (tmp0_iterator_11.o()) {
            var element_9 = tmp0_iterator_11.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            if (element_9.pc_1 === intent.uh_1) {
              tmp$ret$36 = element_9;
              break $l$block_9;
            }
          }
          tmp$ret$36 = null;
        }

        var sender_6 = tmp$ret$36;
        var tmp_29;
        if ((sender_6 == null ? null : sender_6.tc_1) === true) {
          tmp_29 = true;
        } else {
          tmp_29 = intent.di_1 === '0907';
        }

        if (tmp_29) {
          var tmp$ret$38;
          $l$block_10: {
            // Inline function 'kotlin.collections.firstOrNull' call
            var tmp0_iterator_12 = this.fh_1.n9_1.n();
            while (tmp0_iterator_12.o()) {
              var element_10 = tmp0_iterator_12.p();
              // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
              if (element_10.pc_1 === intent.ci_1) {
                tmp$ret$38 = element_10;
                break $l$block_10;
              }
            }
            tmp$ret$38 = null;
          }
          var target_0 = tmp$ret$38;
          if (!(target_0 == null) ? !target_0.nd_1 : false) {
            var tmp_30 = this;
            var tmp_31 = this.fh_1;
            // Inline function 'kotlin.collections.map' call
            var this_5 = this.fh_1.n9_1;
            // Inline function 'kotlin.collections.mapTo' call
            var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_5, 10));
            var tmp0_iterator_13 = this_5.n();
            while (tmp0_iterator_13.o()) {
              var item_1 = tmp0_iterator_13.p();
              // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
              var tmp_32;
              if (item_1.pc_1 === target_0.pc_1) {
                var tmp0_role_0 = PlayerRole_HIDER_getInstance();
                tmp_32 = item_1.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp0_role_0, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, true, false, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, new Long(0, 0));
              } else {
                tmp_32 = item_1;
              }
              var tmp$ret$39 = tmp_32;
              destination_2.k(tmp$ret$39);
            }
            var tmp_33 = destination_2;
            var tmp_34 = pushAlert(this, this.fh_1.aa_1, 'Admin Revive', target_0.qc_1 + ' was revived by Admin!', true, now);
            // Inline function 'kotlin.Long.plus' call
            var tmp$ret$42 = this.fh_1.ea_1.f5(toLong(1));
            tmp_30.fh_1 = tmp_31.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_33, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_34, VOID, VOID, VOID, tmp$ret$42);
          }
        }

        break;
      case 'ADMIN_FORCE_PING':
        var tmp$ret$44;
        $l$block_11: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_14 = this.fh_1.n9_1.n();
          while (tmp0_iterator_14.o()) {
            var element_11 = tmp0_iterator_14.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            if (element_11.pc_1 === intent.uh_1) {
              tmp$ret$44 = element_11;
              break $l$block_11;
            }
          }
          tmp$ret$44 = null;
        }

        var sender_7 = tmp$ret$44;
        var tmp_35;
        if ((sender_7 == null ? null : sender_7.tc_1) === true) {
          tmp_35 = true;
        } else {
          tmp_35 = intent.di_1 === '0907';
        }

        if (tmp_35) {
          this.fh_1 = triggerPingWave(this, this.fh_1, now, numberToLong(this.fh_1.n8_1.hb_1).g6(new Long(1000, 0)));
          var tmp_36 = this;
          var tmp_37 = this.fh_1;
          var tmp_38 = pushAlert(this, this.fh_1.aa_1, 'Admin Radar', 'Admin triggered an immediate Ping Wave!', true, now);
          // Inline function 'kotlin.Long.plus' call
          var tmp$ret$45 = this.fh_1.ea_1.f5(toLong(1));
          tmp_36.fh_1 = tmp_37.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_38, VOID, VOID, VOID, tmp$ret$45);
        }

        break;
      case 'ADMIN_FORCE_SHRINK':
        var tmp$ret$47;
        $l$block_12: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_15 = this.fh_1.n9_1.n();
          while (tmp0_iterator_15.o()) {
            var element_12 = tmp0_iterator_15.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            if (element_12.pc_1 === intent.uh_1) {
              tmp$ret$47 = element_12;
              break $l$block_12;
            }
          }
          tmp$ret$47 = null;
        }

        var sender_8 = tmp$ret$47;
        var tmp_39;
        var tmp_40;
        var tmp_41;
        if ((sender_8 == null ? null : sender_8.tc_1) === true) {
          tmp_41 = true;
        } else {
          tmp_41 = intent.di_1 === '0907';
        }

        if (tmp_41) {
          tmp_40 = this.fh_1.o8_1.equals(MatchPhase_ACTIVE_getInstance());
        } else {
          tmp_40 = false;
        }

        if (tmp_40) {
          tmp_39 = this.fh_1.t8_1 < this.fh_1.n8_1.pa_1;
        } else {
          tmp_39 = false;
        }

        if (tmp_39) {
          var tmp_42 = this;
          var tmp_43 = this.fh_1;
          // Inline function 'kotlin.Long.plus' call
          var tmp$ret$48 = this.fh_1.ea_1.f5(toLong(1));
          tmp_42.fh_1 = tmp_43.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, now, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp$ret$48);
          this.fh_1 = this.sj(now);
        }

        break;
      case 'ADMIN_ADD_TIME':
        var tmp$ret$50;
        $l$block_13: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_16 = this.fh_1.n9_1.n();
          while (tmp0_iterator_16.o()) {
            var element_13 = tmp0_iterator_16.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            if (element_13.pc_1 === intent.uh_1) {
              tmp$ret$50 = element_13;
              break $l$block_13;
            }
          }
          tmp$ret$50 = null;
        }

        var sender_9 = tmp$ret$50;
        var tmp_44;
        if ((sender_9 == null ? null : sender_9.tc_1) === true) {
          tmp_44 = true;
        } else {
          tmp_44 = intent.di_1 === '0907';
        }

        if (tmp_44) {
          var tmp27_elvis_lhs = toLongOrNull(intent.hi_1);
          var addMs = (tmp27_elvis_lhs == null ? new Long(5, 0) : tmp27_elvis_lhs).g6(new Long(60000, 0));
          var tmp_45 = this;
          var tmp_46 = this.fh_1;
          var tmp_47 = this.fh_1.s8_1.f5(addMs);
          var tmp_48 = pushAlert(this, this.fh_1.aa_1, 'Admin Timer', '+' + addMs.h6(new Long(60000, 0)).toString() + 'm added to match clock!', false, now);
          // Inline function 'kotlin.Long.plus' call
          var tmp$ret$51 = this.fh_1.ea_1.f5(toLong(1));
          tmp_45.fh_1 = tmp_46.eh(VOID, VOID, VOID, VOID, VOID, VOID, tmp_47, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_48, VOID, VOID, VOID, tmp$ret$51);
        }

        break;
      case 'ADMIN_UNFREEZE_ALL':
        var tmp$ret$53;
        $l$block_14: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_17 = this.fh_1.n9_1.n();
          while (tmp0_iterator_17.o()) {
            var element_14 = tmp0_iterator_17.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            if (element_14.pc_1 === intent.uh_1) {
              tmp$ret$53 = element_14;
              break $l$block_14;
            }
          }
          tmp$ret$53 = null;
        }

        var sender_10 = tmp$ret$53;
        var tmp_49;
        if ((sender_10 == null ? null : sender_10.tc_1) === true) {
          tmp_49 = true;
        } else {
          tmp_49 = intent.di_1 === '0907';
        }

        if (tmp_49) {
          var tmp_50 = this;
          var tmp_51 = this.fh_1;
          // Inline function 'kotlin.collections.map' call
          var this_6 = this.fh_1.n9_1;
          // Inline function 'kotlin.collections.mapTo' call
          var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_6, 10));
          var tmp0_iterator_18 = this_6.n();
          while (tmp0_iterator_18.o()) {
            var item_2 = tmp0_iterator_18.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            var tmp$ret$54 = item_2.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, false, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, new Long(0, 0));
            destination_3.k(tmp$ret$54);
          }
          var tmp_52 = destination_3;
          var tmp_53 = pushAlert(this, this.fh_1.aa_1, 'Admin Unfreeze', 'All players unfrozen!', false, now);
          // Inline function 'kotlin.Long.plus' call
          var tmp$ret$57 = this.fh_1.ea_1.f5(toLong(1));
          tmp_50.fh_1 = tmp_51.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_52, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_53, VOID, VOID, VOID, tmp$ret$57);
        }

        break;
      case 'ADMIN_TELEPORT_PLAYER':
        var tmp$ret$59;
        $l$block_15: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_19 = this.fh_1.n9_1.n();
          while (tmp0_iterator_19.o()) {
            var element_15 = tmp0_iterator_19.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            if (element_15.pc_1 === intent.uh_1) {
              tmp$ret$59 = element_15;
              break $l$block_15;
            }
          }
          tmp$ret$59 = null;
        }

        var sender_11 = tmp$ret$59;
        var tmp_54;
        if ((sender_11 == null ? null : sender_11.tc_1) === true) {
          tmp_54 = true;
        } else {
          tmp_54 = intent.di_1 === '0907';
        }

        if (tmp_54) {
          var tmp$ret$61;
          $l$block_16: {
            // Inline function 'kotlin.collections.firstOrNull' call
            var tmp0_iterator_20 = this.fh_1.n9_1.n();
            while (tmp0_iterator_20.o()) {
              var element_16 = tmp0_iterator_20.p();
              // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
              if (element_16.pc_1 === intent.ci_1) {
                tmp$ret$61 = element_16;
                break $l$block_16;
              }
            }
            tmp$ret$61 = null;
          }
          var target_1 = tmp$ret$61;
          if (!(target_1 == null)) {
            var tmp_55;
            if (!(intent.zh_1 === 0.0)) {
              tmp_55 = intent.zh_1;
            } else {
              var tmp31_elvis_lhs = sender_11 == null ? null : sender_11.yc_1;
              tmp_55 = tmp31_elvis_lhs == null ? this.fh_1.v8_1 : tmp31_elvis_lhs;
            }
            var destLat = tmp_55;
            var tmp_56;
            if (!(intent.ai_1 === 0.0)) {
              tmp_56 = intent.ai_1;
            } else {
              var tmp33_elvis_lhs = sender_11 == null ? null : sender_11.zc_1;
              tmp_56 = tmp33_elvis_lhs == null ? this.fh_1.w8_1 : tmp33_elvis_lhs;
            }
            var destLon = tmp_56;
            var tmp_57 = this;
            var tmp_58 = this.fh_1;
            // Inline function 'kotlin.collections.map' call
            var this_7 = this.fh_1.n9_1;
            // Inline function 'kotlin.collections.mapTo' call
            var destination_4 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_7, 10));
            var tmp0_iterator_21 = this_7.n();
            while (tmp0_iterator_21.o()) {
              var item_3 = tmp0_iterator_21.p();
              // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
              var tmp$ret$62 = item_3.pc_1 === target_1.pc_1 ? item_3.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, destLat, destLon, VOID, destLat, destLon, VOID, VOID, VOID, VOID, now) : item_3;
              destination_4.k(tmp$ret$62);
            }
            var tmp_59 = destination_4;
            var tmp_60 = pushAlert(this, this.fh_1.aa_1, 'Admin Teleport', target_1.qc_1 + ' teleported by Admin!', true, now);
            // Inline function 'kotlin.Long.plus' call
            var tmp$ret$65 = this.fh_1.ea_1.f5(toLong(1));
            tmp_57.fh_1 = tmp_58.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_59, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_60, VOID, VOID, VOID, tmp$ret$65);
          }
        }

        break;
      case 'ADMIN_FREEZE_PLAYER':
        var tmp$ret$67;
        $l$block_17: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_22 = this.fh_1.n9_1.n();
          while (tmp0_iterator_22.o()) {
            var element_17 = tmp0_iterator_22.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            if (element_17.pc_1 === intent.uh_1) {
              tmp$ret$67 = element_17;
              break $l$block_17;
            }
          }
          tmp$ret$67 = null;
        }

        var sender_12 = tmp$ret$67;
        var tmp_61;
        if ((sender_12 == null ? null : sender_12.tc_1) === true) {
          tmp_61 = true;
        } else {
          tmp_61 = intent.di_1 === '0907';
        }

        if (tmp_61) {
          var tmp$ret$69;
          $l$block_18: {
            // Inline function 'kotlin.collections.firstOrNull' call
            var tmp0_iterator_23 = this.fh_1.n9_1.n();
            while (tmp0_iterator_23.o()) {
              var element_18 = tmp0_iterator_23.p();
              // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
              if (element_18.pc_1 === intent.ci_1) {
                tmp$ret$69 = element_18;
                break $l$block_18;
              }
            }
            tmp$ret$69 = null;
          }
          var target_2 = tmp$ret$69;
          if (!(target_2 == null)) {
            var tmp_62 = this;
            var tmp_63 = this.fh_1;
            // Inline function 'kotlin.collections.map' call
            var this_8 = this.fh_1.n9_1;
            // Inline function 'kotlin.collections.mapTo' call
            var destination_5 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_8, 10));
            var tmp0_iterator_24 = this_8.n();
            while (tmp0_iterator_24.o()) {
              var item_4 = tmp0_iterator_24.p();
              // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
              var tmp$ret$70 = item_4.pc_1 === target_2.pc_1 ? item_4.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, intent.gi_1, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, intent.gi_1 ? now.f5(new Long(60000, 0)) : new Long(0, 0)) : item_4;
              destination_5.k(tmp$ret$70);
            }
            var tmp_64 = destination_5;
            var tmp_65 = pushAlert(this, this.fh_1.aa_1, 'Admin Freeze', intent.gi_1 ? target_2.qc_1 + ' frozen by Admin!' : target_2.qc_1 + ' thawed by Admin!', false, now);
            // Inline function 'kotlin.Long.plus' call
            var tmp$ret$73 = this.fh_1.ea_1.f5(toLong(1));
            tmp_62.fh_1 = tmp_63.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_64, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_65, VOID, VOID, VOID, tmp$ret$73);
          }
        }

        break;
      case 'ADMIN_SPECTATE_PLAYER':
        var tmp$ret$75;
        $l$block_19: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_25 = this.fh_1.n9_1.n();
          while (tmp0_iterator_25.o()) {
            var element_19 = tmp0_iterator_25.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            if (element_19.pc_1 === intent.uh_1) {
              tmp$ret$75 = element_19;
              break $l$block_19;
            }
          }
          tmp$ret$75 = null;
        }

        var sender_13 = tmp$ret$75;
        var tmp_66;
        if ((sender_13 == null ? null : sender_13.tc_1) === true) {
          tmp_66 = true;
        } else {
          tmp_66 = intent.di_1 === '0907';
        }

        if (tmp_66) {
          var tmp$ret$77;
          $l$block_20: {
            // Inline function 'kotlin.collections.firstOrNull' call
            var tmp0_iterator_26 = this.fh_1.n9_1.n();
            while (tmp0_iterator_26.o()) {
              var element_20 = tmp0_iterator_26.p();
              // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
              if (element_20.pc_1 === intent.ci_1) {
                tmp$ret$77 = element_20;
                break $l$block_20;
              }
            }
            tmp$ret$77 = null;
          }
          var target_3 = tmp$ret$77;
          if (!(target_3 == null)) {
            var tmp_67 = this;
            var tmp_68 = this.fh_1;
            // Inline function 'kotlin.collections.map' call
            var this_9 = this.fh_1.n9_1;
            // Inline function 'kotlin.collections.mapTo' call
            var destination_6 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_9, 10));
            var tmp0_iterator_27 = this_9.n();
            while (tmp0_iterator_27.o()) {
              var item_5 = tmp0_iterator_27.p();
              // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
              var tmp$ret$78 = item_5.pc_1 === target_3.pc_1 ? item_5.dh(VOID, VOID, VOID, VOID, VOID, VOID, intent.gi_1) : item_5;
              destination_6.k(tmp$ret$78);
            }
            var tmp_69 = destination_6;
            var tmp_70 = pushAlert(this, this.fh_1.aa_1, 'Admin Role', intent.gi_1 ? target_3.qc_1 + ' moved to spectators!' : target_3.qc_1 + ' returned to the match!', false, now);
            // Inline function 'kotlin.Long.plus' call
            var tmp$ret$81 = this.fh_1.ea_1.f5(toLong(1));
            tmp_67.fh_1 = tmp_68.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_69, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_70, VOID, VOID, VOID, tmp$ret$81);
          }
        }

        break;
      case 'ADMIN_RESET_ZONE':
        var tmp$ret$83;
        $l$block_21: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_28 = this.fh_1.n9_1.n();
          while (tmp0_iterator_28.o()) {
            var element_21 = tmp0_iterator_28.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            if (element_21.pc_1 === intent.uh_1) {
              tmp$ret$83 = element_21;
              break $l$block_21;
            }
          }
          tmp$ret$83 = null;
        }

        var sender_14 = tmp$ret$83;
        var tmp_71;
        if ((sender_14 == null ? null : sender_14.tc_1) === true) {
          tmp_71 = true;
        } else {
          tmp_71 = intent.di_1 === '0907';
        }

        if (tmp_71) {
          var tmp_72 = this;
          var tmp37_$this = this.fh_1;
          var tmp38_currentZoneLat = this.fh_1.n8_1.ja_1;
          var tmp39_currentZoneLon = this.fh_1.n8_1.ka_1;
          var tmp40_currentZoneRadiusMeters = this.fh_1.n8_1.na_1;
          var tmp41_nextZoneLat = this.fh_1.n8_1.ja_1;
          var tmp42_nextZoneLon = this.fh_1.n8_1.ka_1;
          var tmp43_alerts = pushAlert(this, this.fh_1.aa_1, 'Admin Zone', 'Red zone reset to its starting size!', true, now);
          // Inline function 'kotlin.Long.plus' call
          var tmp44_sequence = this.fh_1.ea_1.f5(toLong(1));
          tmp_72.fh_1 = tmp37_$this.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, 0, new Long(0, 0), tmp38_currentZoneLat, tmp39_currentZoneLon, tmp40_currentZoneRadiusMeters, tmp41_nextZoneLat, tmp42_nextZoneLon, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp43_alerts, VOID, VOID, VOID, tmp44_sequence);
        }

        break;
      case 'ADMIN_REVEAL_ALL':
        var tmp$ret$86;
        $l$block_22: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_29 = this.fh_1.n9_1.n();
          while (tmp0_iterator_29.o()) {
            var element_22 = tmp0_iterator_29.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            if (element_22.pc_1 === intent.uh_1) {
              tmp$ret$86 = element_22;
              break $l$block_22;
            }
          }
          tmp$ret$86 = null;
        }

        var sender_15 = tmp$ret$86;
        var tmp_73;
        if ((sender_15 == null ? null : sender_15.tc_1) === true) {
          tmp_73 = true;
        } else {
          tmp_73 = intent.di_1 === '0907';
        }

        if (tmp_73) {
          var tmp_74 = this;
          var tmp_75 = this.fh_1;
          // Inline function 'kotlin.collections.map' call
          var this_10 = this.fh_1.n9_1;
          // Inline function 'kotlin.collections.mapTo' call
          var destination_7 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_10, 10));
          var tmp0_iterator_30 = this_10.n();
          while (tmp0_iterator_30.o()) {
            var item_6 = tmp0_iterator_30.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            var tmp$ret$87 = ((item_6.nd_1 ? !item_6.vc_1 : false) ? !item_6.wc_1.gg() : false) ? item_6.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, item_6.yc_1, item_6.zc_1, VOID, VOID, VOID, now) : item_6;
            destination_7.k(tmp$ret$87);
          }
          var tmp_76 = destination_7;
          var tmp_77 = pushAlert(this, this.fh_1.aa_1, 'Admin Reveal', 'All hider positions revealed!', true, now);
          // Inline function 'kotlin.Long.plus' call
          var tmp$ret$90 = this.fh_1.ea_1.f5(toLong(1));
          tmp_74.fh_1 = tmp_75.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_76, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_77, VOID, VOID, VOID, tmp$ret$90);
        }

        break;
      case 'ADMIN_END_MATCH':
        var tmp$ret$92;
        $l$block_23: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_31 = this.fh_1.n9_1.n();
          while (tmp0_iterator_31.o()) {
            var element_23 = tmp0_iterator_31.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            if (element_23.pc_1 === intent.uh_1) {
              tmp$ret$92 = element_23;
              break $l$block_23;
            }
          }
          tmp$ret$92 = null;
        }

        var sender_16 = tmp$ret$92;
        var tmp_78;
        if ((sender_16 == null ? null : sender_16.tc_1) === true) {
          tmp_78 = true;
        } else {
          tmp_78 = intent.di_1 === '0907';
        }

        if (tmp_78) {
          this.fh_1 = this.tj(now);
        }

        break;
      case 'ADMIN_SPAWN_AIRDROP':
        var tmp$ret$94;
        $l$block_24: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_32 = this.fh_1.n9_1.n();
          while (tmp0_iterator_32.o()) {
            var element_24 = tmp0_iterator_32.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            if (element_24.pc_1 === intent.uh_1) {
              tmp$ret$94 = element_24;
              break $l$block_24;
            }
          }
          tmp$ret$94 = null;
        }

        var sender_17 = tmp$ret$94;
        var tmp_79;
        if ((sender_17 == null ? null : sender_17.tc_1) === true) {
          tmp_79 = true;
        } else {
          tmp_79 = intent.di_1 === '0907';
        }

        if (tmp_79) {
          var precise = !(intent.zh_1 === 0.0) ? true : !(intent.ai_1 === 0.0);
          var pt = precise ? new LatLon(intent.zh_1, intent.ai_1) : GeoMath_instance.ig(this.fh_1.v8_1, this.fh_1.w8_1, this.fh_1.x8_1 * 0.75);
          var tmp_80 = this;
          var tmp_81 = this.fh_1;
          var tmp_82 = this.fh_1.p9_1;
          var tmp48_elvis_lhs = toIntOrNull(intent.hi_1);
          var tmp_83 = plus(tmp_82, new AirdropCrate(VOID, pt.jf_1, pt.kf_1, tmp48_elvis_lhs == null ? 100 : tmp48_elvis_lhs, VOID, now));
          var tmp_84 = pushAlert(this, this.fh_1.aa_1, 'Admin Airdrop', precise ? 'Airdrop dropped at the picked spot!' : 'Airdrop dropped inside the zone!', true, now);
          // Inline function 'kotlin.Long.plus' call
          var tmp$ret$95 = this.fh_1.ea_1.f5(toLong(1));
          tmp_80.fh_1 = tmp_81.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_83, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_84, VOID, VOID, VOID, tmp$ret$95);
        }

        break;
      case 'ADMIN_SPAWN_NUKE':
        var tmp$ret$97;
        $l$block_25: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_33 = this.fh_1.n9_1.n();
          while (tmp0_iterator_33.o()) {
            var element_25 = tmp0_iterator_33.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            if (element_25.pc_1 === intent.uh_1) {
              tmp$ret$97 = element_25;
              break $l$block_25;
            }
          }
          tmp$ret$97 = null;
        }

        var sender_18 = tmp$ret$97;
        var tmp_85;
        if ((sender_18 == null ? null : sender_18.tc_1) === true) {
          tmp_85 = true;
        } else {
          tmp_85 = intent.di_1 === '0907';
        }

        if (tmp_85) {
          var tmp_86;
          if (!(intent.zh_1 === 0.0) ? true : !(intent.ai_1 === 0.0)) {
            tmp_86 = new LatLon(intent.zh_1, intent.ai_1);
          } else {
            var tmp51_elvis_lhs = sender_18 == null ? null : sender_18.yc_1;
            var tmp_87 = tmp51_elvis_lhs == null ? this.fh_1.v8_1 : tmp51_elvis_lhs;
            var tmp53_elvis_lhs = sender_18 == null ? null : sender_18.zc_1;
            tmp_86 = new LatLon(tmp_87, tmp53_elvis_lhs == null ? this.fh_1.w8_1 : tmp53_elvis_lhs);
          }
          var pt_0 = tmp_86;
          var tmp_88 = this;
          var tmp_89 = this.fh_1;
          var tmp_90 = this.fh_1.o9_1;
          var tmp_91 = TacticalItemType_NUKE_getInstance();
          var tmp55_elvis_lhs = sender_18 == null ? null : sender_18.pc_1;
          var tmp_92 = tmp55_elvis_lhs == null ? 'admin' : tmp55_elvis_lhs;
          var tmp57_elvis_lhs = sender_18 == null ? null : sender_18.qc_1;
          var tmp_93 = plus(tmp_90, new DeployedObject(VOID, tmp_91, tmp_92, tmp57_elvis_lhs == null ? 'Admin' : tmp57_elvis_lhs, pt_0.jf_1, pt_0.kf_1, 80.0, now, now.f5(new Long(30000, 0))));
          var tmp_94 = pushAlert(this, this.fh_1.aa_1, 'Admin Nuke', 'A 30s nuke was armed at the picked spot!', true, now);
          // Inline function 'kotlin.Long.plus' call
          var tmp$ret$98 = this.fh_1.ea_1.f5(toLong(1));
          tmp_88.fh_1 = tmp_89.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_93, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_94, VOID, VOID, VOID, tmp$ret$98);
        }

        break;
      case 'ADMIN_TELEPORT_ALL':
        var tmp$ret$100;
        $l$block_26: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_34 = this.fh_1.n9_1.n();
          while (tmp0_iterator_34.o()) {
            var element_26 = tmp0_iterator_34.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            if (element_26.pc_1 === intent.uh_1) {
              tmp$ret$100 = element_26;
              break $l$block_26;
            }
          }
          tmp$ret$100 = null;
        }

        var sender_19 = tmp$ret$100;
        var tmp_95;
        if ((sender_19 == null ? null : sender_19.tc_1) === true) {
          tmp_95 = true;
        } else {
          tmp_95 = intent.di_1 === '0907';
        }

        if (tmp_95) {
          var tmp_96;
          if (!(intent.zh_1 === 0.0)) {
            tmp_96 = intent.zh_1;
          } else {
            var tmp60_elvis_lhs = sender_19 == null ? null : sender_19.yc_1;
            tmp_96 = tmp60_elvis_lhs == null ? this.fh_1.v8_1 : tmp60_elvis_lhs;
          }
          var destLat_0 = tmp_96;
          var tmp_97;
          if (!(intent.ai_1 === 0.0)) {
            tmp_97 = intent.ai_1;
          } else {
            var tmp62_elvis_lhs = sender_19 == null ? null : sender_19.zc_1;
            tmp_97 = tmp62_elvis_lhs == null ? this.fh_1.w8_1 : tmp62_elvis_lhs;
          }
          var destLon_0 = tmp_97;
          var tmp_98 = this;
          var tmp_99 = this.fh_1;
          // Inline function 'kotlin.collections.map' call
          var this_11 = this.fh_1.n9_1;
          // Inline function 'kotlin.collections.mapTo' call
          var destination_8 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_11, 10));
          var tmp0_iterator_35 = this_11.n();
          while (tmp0_iterator_35.o()) {
            var item_7 = tmp0_iterator_35.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            var tmp$ret$101 = (item_7.nd_1 ? !item_7.vc_1 : false) ? item_7.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, destLat_0, destLon_0, VOID, destLat_0, destLon_0, VOID, VOID, VOID, VOID, now) : item_7;
            destination_8.k(tmp$ret$101);
          }
          var tmp_100 = destination_8;
          var tmp_101 = pushAlert(this, this.fh_1.aa_1, 'Admin Teleport', 'Everyone teleported!', true, now);
          // Inline function 'kotlin.Long.plus' call
          var tmp$ret$104 = this.fh_1.ea_1.f5(toLong(1));
          tmp_98.fh_1 = tmp_99.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_100, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_101, VOID, VOID, VOID, tmp$ret$104);
        }

        break;
      case 'ADMIN_REVIVE_ALL':
        var tmp$ret$106;
        $l$block_27: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_36 = this.fh_1.n9_1.n();
          while (tmp0_iterator_36.o()) {
            var element_27 = tmp0_iterator_36.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            if (element_27.pc_1 === intent.uh_1) {
              tmp$ret$106 = element_27;
              break $l$block_27;
            }
          }
          tmp$ret$106 = null;
        }

        var sender_20 = tmp$ret$106;
        var tmp_102;
        if ((sender_20 == null ? null : sender_20.tc_1) === true) {
          tmp_102 = true;
        } else {
          tmp_102 = intent.di_1 === '0907';
        }

        if (tmp_102) {
          var tmp_103 = this;
          var tmp_104 = this.fh_1;
          // Inline function 'kotlin.collections.map' call
          var this_12 = this.fh_1.n9_1;
          // Inline function 'kotlin.collections.mapTo' call
          var destination_9 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_12, 10));
          var tmp0_iterator_37 = this_12.n();
          while (tmp0_iterator_37.o()) {
            var item_8 = tmp0_iterator_37.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            var tmp_105;
            if (!item_8.nd_1 ? !item_8.vc_1 : false) {
              var tmp0_role_1 = item_8.wc_1.equals(PlayerRole_ELIMINATED_getInstance()) ? PlayerRole_HIDER_getInstance() : item_8.wc_1;
              tmp_105 = item_8.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp0_role_1, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, true, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, new Long(0, 0));
            } else {
              tmp_105 = item_8;
            }
            var tmp$ret$107 = tmp_105;
            destination_9.k(tmp$ret$107);
          }
          var tmp_106 = destination_9;
          var tmp_107 = pushAlert(this, this.fh_1.aa_1, 'Admin Revive', 'All eliminated players revived!', true, now);
          // Inline function 'kotlin.Long.plus' call
          var tmp$ret$110 = this.fh_1.ea_1.f5(toLong(1));
          tmp_103.fh_1 = tmp_104.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_106, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_107, VOID, VOID, VOID, tmp$ret$110);
          this.fh_1 = evaluateWinConditions(this, this.fh_1, now);
        }

        break;
      case 'ADMIN_FREEZE_ALL':
        var tmp$ret$112;
        $l$block_28: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_38 = this.fh_1.n9_1.n();
          while (tmp0_iterator_38.o()) {
            var element_28 = tmp0_iterator_38.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            if (element_28.pc_1 === intent.uh_1) {
              tmp$ret$112 = element_28;
              break $l$block_28;
            }
          }
          tmp$ret$112 = null;
        }

        var sender_21 = tmp$ret$112;
        var tmp_108;
        if ((sender_21 == null ? null : sender_21.tc_1) === true) {
          tmp_108 = true;
        } else {
          tmp_108 = intent.di_1 === '0907';
        }

        if (tmp_108) {
          var tmp_109 = this;
          var tmp_110 = this.fh_1;
          // Inline function 'kotlin.collections.map' call
          var this_13 = this.fh_1.n9_1;
          // Inline function 'kotlin.collections.mapTo' call
          var destination_10 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_13, 10));
          var tmp0_iterator_39 = this_13.n();
          while (tmp0_iterator_39.o()) {
            var item_9 = tmp0_iterator_39.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            var tmp$ret$113 = (item_9.nd_1 ? !item_9.vc_1 : false) ? item_9.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, true, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, now.f5(new Long(30000, 0))) : item_9;
            destination_10.k(tmp$ret$113);
          }
          var tmp_111 = destination_10;
          var tmp_112 = pushAlert(this, this.fh_1.aa_1, 'Admin Freeze', 'Everyone frozen for 30s!', true, now);
          // Inline function 'kotlin.Long.plus' call
          var tmp$ret$116 = this.fh_1.ea_1.f5(toLong(1));
          tmp_109.fh_1 = tmp_110.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_111, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_112, VOID, VOID, VOID, tmp$ret$116);
        }

        break;
      case 'ADMIN_SKIP_HIDING':
        var tmp$ret$118;
        $l$block_29: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_40 = this.fh_1.n9_1.n();
          while (tmp0_iterator_40.o()) {
            var element_29 = tmp0_iterator_40.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            if (element_29.pc_1 === intent.uh_1) {
              tmp$ret$118 = element_29;
              break $l$block_29;
            }
          }
          tmp$ret$118 = null;
        }

        var sender_22 = tmp$ret$118;
        var tmp_113;
        var tmp_114;
        if ((sender_22 == null ? null : sender_22.tc_1) === true) {
          tmp_114 = true;
        } else {
          tmp_114 = intent.di_1 === '0907';
        }

        if (tmp_114) {
          tmp_113 = this.fh_1.o8_1.equals(MatchPhase_HIDING_getInstance());
        } else {
          tmp_113 = false;
        }

        if (tmp_113) {
          var tmp_115 = this;
          var tmp66_$this = this.fh_1;
          var tmp67_phase = MatchPhase_ACTIVE_getInstance();
          var tmp68_alerts = pushAlert(this, this.fh_1.aa_1, 'Hunt Begins!', 'Admin started the hunt early!', true, now);
          // Inline function 'kotlin.Long.plus' call
          var tmp69_sequence = this.fh_1.ea_1.f5(toLong(1));
          tmp_115.fh_1 = tmp66_$this.eh(VOID, VOID, tmp67_phase, VOID, VOID, now, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp68_alerts, VOID, VOID, true, tmp69_sequence);
        }

        break;
      case 'ADMIN_CLEAR_ALERTS':
        var tmp$ret$121;
        $l$block_30: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_41 = this.fh_1.n9_1.n();
          while (tmp0_iterator_41.o()) {
            var element_30 = tmp0_iterator_41.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
            if (element_30.pc_1 === intent.uh_1) {
              tmp$ret$121 = element_30;
              break $l$block_30;
            }
          }
          tmp$ret$121 = null;
        }

        var sender_23 = tmp$ret$121;
        var tmp_116;
        if ((sender_23 == null ? null : sender_23.tc_1) === true) {
          tmp_116 = true;
        } else {
          tmp_116 = intent.di_1 === '0907';
        }

        if (tmp_116) {
          var tmp_117 = this;
          var tmp_118 = this.fh_1;
          var tmp_119 = emptyList();
          // Inline function 'kotlin.Long.plus' call
          var tmp$ret$122 = this.fh_1.ea_1.f5(toLong(1));
          tmp_117.fh_1 = tmp_118.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_119, VOID, VOID, VOID, tmp$ret$122);
        }

        break;
      case 'QUICK_PING':
        // Inline function 'kotlin.text.ifBlank' call

        var this_14 = intent.hi_1;
        var tmp_120;
        if (isBlank(this_14)) {
          // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
          tmp_120 = 'Rally!';
        } else {
          tmp_120 = this_14;
        }

        var tmp$ret$124 = tmp_120;
        var ping = new QuickPingMarker(VOID, intent.uh_1, intent.vh_1, tmp$ret$124, intent.zh_1, intent.ai_1, intent.gi_1, now.f5(new Long(45000, 0)));
        var offset = coerceAtLeast_0(now.f6(this.fh_1.q8_1), new Long(0, 0));
        this.hh_1.k(new MatchEvent(offset, 'PING', intent.vh_1, null, intent.zh_1, intent.ai_1, 0.0, intent.vh_1 + ' dropped ping: ' + ping.xj_1));
        var tmp_121 = this;
        var tmp_122 = this.fh_1;
        // Inline function 'kotlin.collections.filter' call

        // Inline function 'kotlin.collections.filterTo' call

        var this_15 = this.fh_1.z9_1;
        var destination_11 = ArrayList_init_$Create$();
        var tmp0_iterator_42 = this_15.n();
        while (tmp0_iterator_42.o()) {
          var element_31 = tmp0_iterator_42.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.applyIntent.<anonymous>' call
          if (element_31.bk_1.j5(now) > 0) {
            destination_11.k(element_31);
          }
        }

        var tmp_123 = takeLast(plus(destination_11, ping), 20);
        var tmp_124 = pushAlert(this, this.fh_1.aa_1, 'Quick Ping', intent.vh_1 + ': ' + ping.xj_1, false, now);
        // Inline function 'kotlin.Long.plus' call

        var tmp$ret$128 = this.fh_1.ea_1.f5(toLong(1));
        tmp_121.fh_1 = tmp_122.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_123, tmp_124, VOID, VOID, VOID, tmp$ret$128);
        break;
    }
    return this.fh_1;
  };
  protoOf(GameEngine).sj = function (now) {
    if (!this.fh_1.o8_1.equals(MatchPhase_HIDING_getInstance()) ? !this.fh_1.o8_1.equals(MatchPhase_ACTIVE_getInstance()) : false)
      return this.fh_1;
    var cfg = this.fh_1.n8_1;
    var nextState = this.fh_1;
    var newAlerts = nextState.aa_1;
    if (nextState.o8_1.equals(MatchPhase_HIDING_getInstance()) ? now.j5(nextState.r8_1) >= 0 : false) {
      var tmp0_$this = nextState;
      var tmp1_phase = MatchPhase_ACTIVE_getInstance();
      nextState = tmp0_$this.eh(VOID, VOID, tmp1_phase, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, now, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, true);
      newAlerts = pushAlert(this, newAlerts, 'Hunt Begins!', 'Prepare time ended\u2014game is LIVE!', true, now);
    }
    if (!cfg.wa_1 ? now.j5(nextState.s8_1) >= 0 : false) {
      return finalizeMatchByTimer(this, nextState, now);
    }
    if (((cfg.tb_1 ? cfg.vb_1.equals(CreditsMode_REFILL_getInstance()) : false) ? cfg.wb_1 > 0 : false) ? nextState.o8_1.equals(MatchPhase_ACTIVE_getInstance()) : false) {
      // Inline function 'kotlin.Long.div' call
      var this_0 = new Long(60000, 0);
      var other = coerceAtLeast_1(cfg.wb_1, 1);
      var tmp$ret$0 = this_0.h6(toLong(other));
      var intervalPerCoinMs = coerceAtLeast_0(tmp$ret$0, new Long(500, 0));
      var elapsedCoinMs = now.f6(nextState.l9_1);
      if (elapsedCoinMs.j5(intervalPerCoinMs) >= 0) {
        var coinsToAward = coerceAtLeast_1(elapsedCoinMs.h6(intervalPerCoinMs).l6(), 1);
        var tmp = nextState;
        var tmp_0 = nextState.l9_1.f5(numberToLong(coinsToAward).g6(intervalPerCoinMs));
        // Inline function 'kotlin.collections.map' call
        var this_1 = nextState.n9_1;
        // Inline function 'kotlin.collections.mapTo' call
        var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
        var tmp0_iterator = this_1.n();
        while (tmp0_iterator.o()) {
          var item = tmp0_iterator.p();
          // Inline function 'com.seekzone.app.engine.GameEngine.tick.<anonymous>' call
          var tmp_1;
          if (item.nd_1 ? !item.vc_1 : false) {
            tmp_1 = item.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, item.id_1 + coinsToAward | 0, VOID, item.kd_1 + coinsToAward | 0);
          } else {
            tmp_1 = item;
          }
          var tmp$ret$1 = tmp_1;
          destination.k(tmp$ret$1);
        }
        nextState = tmp.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_0, VOID, destination);
      }
    }
    if (((cfg.pa_1 > 1 ? nextState.o8_1.equals(MatchPhase_ACTIVE_getInstance()) : false) ? nextState.u8_1.j5(new Long(0, 0)) > 0 : false) ? now.j5(nextState.u8_1) >= 0 : false) {
      var nextStage = nextState.t8_1 + 1 | 0;
      if (nextStage <= cfg.pa_1) {
        var targetRadius = computeStageRadius(this, cfg, nextStage);
        var newCenter = new LatLon(nextState.y8_1, nextState.z8_1);
        var nextRadiusAfter = computeStageRadius(this, cfg, nextStage + 1 | 0);
        var tmp_2;
        if (nextStage < cfg.pa_1) {
          tmp_2 = computeNextShrinkCenter(this, cfg, nextStage, newCenter, targetRadius, nextRadiusAfter);
        } else {
          tmp_2 = newCenter;
        }
        var upcomingCenter = tmp_2;
        var remainingMs = cfg.wa_1 ? new Long(300000, 0) : coerceAtLeast_0(nextState.s8_1.f6(now).f6(numberToLong(cfg.ra_1).g6(new Long(1000, 0))), new Long(30000, 0));
        var stagesLeft = coerceAtLeast_1(cfg.pa_1 - nextStage | 0, 1);
        var tmp_3;
        if (nextStage < cfg.pa_1) {
          // Inline function 'kotlin.Long.div' call
          var tmp$ret$4 = remainingMs.h6(toLong(stagesLeft));
          tmp_3 = now.f5(tmp$ret$4);
        } else {
          tmp_3 = new Long(0, 0);
        }
        var nextShrinkAt = tmp_3;
        var moveSec = cfg.ta_1;
        if (moveSec > 0) {
          var tmp2_$this = nextState;
          var tmp3_zoneMoveStartLat = nextState.v8_1;
          var tmp4_zoneMoveStartLon = nextState.w8_1;
          var tmp5_zoneMoveStartRadiusMeters = nextState.x8_1;
          var tmp6_zoneMoveTargetLat = newCenter.jf_1;
          var tmp7_zoneMoveTargetLon = newCenter.kf_1;
          var tmp8_zoneMoveEndsAt = now.f5(numberToLong(moveSec).g6(new Long(1000, 0)));
          var tmp9_nextZoneLat = upcomingCenter.jf_1;
          var tmp10_nextZoneLon = upcomingCenter.kf_1;
          nextState = tmp2_$this.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, nextStage, nextShrinkAt, VOID, VOID, VOID, tmp9_nextZoneLat, tmp10_nextZoneLon, nextRadiusAfter, tmp3_zoneMoveStartLat, tmp4_zoneMoveStartLon, tmp5_zoneMoveStartRadiusMeters, tmp6_zoneMoveTargetLat, tmp7_zoneMoveTargetLon, targetRadius, now, tmp8_zoneMoveEndsAt);
        } else {
          var tmp11_$this = nextState;
          var tmp12_currentZoneLat = newCenter.jf_1;
          var tmp13_currentZoneLon = newCenter.kf_1;
          var tmp14_nextZoneLat = upcomingCenter.jf_1;
          var tmp15_nextZoneLon = upcomingCenter.kf_1;
          nextState = tmp11_$this.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, nextStage, nextShrinkAt, tmp12_currentZoneLat, tmp13_currentZoneLon, targetRadius, tmp14_nextZoneLat, tmp15_nextZoneLon, nextRadiusAfter);
        }
        var offset = now.f6(nextState.q8_1);
        this.ih_1.k(new ZoneSnapshot(offset, newCenter.jf_1, newCenter.kf_1, targetRadius, nextStage, false));
        var shrinkNum = nextStage - 1 | 0;
        var moveMsg = moveSec > 0 ? ' (Moving in slowly over ' + moveSec + 's)' : '';
        this.hh_1.k(new MatchEvent(offset, 'SHRINK', 'Arena', null, newCenter.jf_1, newCenter.kf_1, targetRadius, 'Shrink #' + shrinkNum + ' (Stage ' + nextStage + '/' + cfg.pa_1 + '): Circle shrinking to ' + roundToInt(targetRadius) + 'm' + moveMsg));
        newAlerts = pushAlert(this, newAlerts, 'Zone Shrinking!', 'Shrink #' + shrinkNum + ' active' + moveMsg + '!', true, now);
      }
    }
    if (nextState.i9_1.j5(nextState.h9_1) > 0 ? now.j5(nextState.i9_1) <= 0 : false) {
      var tmp16_container = nextState.ck(now);
      var curLat = tmp16_container.b5();
      var curLon = tmp16_container.c5();
      var curRad = tmp16_container.l8();
      nextState = nextState.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, curLat, curLon, curRad);
    }
    if ((cfg.gb_1 ? nextState.o8_1.equals(MatchPhase_ACTIVE_getInstance()) : false) ? now.j5(nextState.j9_1) >= 0 : false) {
      var tmp_4;
      if (cfg.ib_1 ? nextState.t8_1 >= cfg.pa_1 : false) {
        tmp_4 = coerceAtLeast_0(numberToLong(cfg.hb_1).g6(new Long(500, 0)), new Long(15000, 0));
      } else {
        tmp_4 = numberToLong(cfg.hb_1).g6(new Long(1000, 0));
      }
      var intervalMs = tmp_4;
      nextState = triggerPingWave(this, nextState, now, intervalMs);
      if (cfg.ha_1.equals(GameMode_MR_X_HUNT_getInstance())) {
        newAlerts = pushAlert(this, newAlerts, 'Mr. X Radar Ping', "Detectives received Mr. X's latest coordinates!", false, now);
      }
    }
    if (cfg.bc_1 ? nextState.o8_1.equals(MatchPhase_ACTIVE_getInstance()) : false) {
      if (now.f6(this.mh_1).j5(new Long(90000, 0)) >= 0 ? nextState.p9_1.s() < 3 : false) {
        this.mh_1 = now;
        var tmp_5;
        if ((cfg.la_1.equals(ZoneShape_CUSTOM_AREA_getInstance()) ? cfg.ma_1.s() >= 3 : false) ? nextState.t8_1 === 1 : false) {
          tmp_5 = GeoMath_instance.cj(cfg.ma_1, new LatLon(nextState.v8_1, nextState.w8_1));
        } else {
          tmp_5 = GeoMath_instance.ig(nextState.v8_1, nextState.w8_1, nextState.x8_1 * 0.75);
        }
        var dropPt = tmp_5;
        var crate = new AirdropCrate(VOID, dropPt.jf_1, dropPt.kf_1, 100, VOID, now);
        nextState = nextState.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, plus(nextState.p9_1, crate));
        newAlerts = pushAlert(this, newAlerts, 'Airdrop Spawned!', 'Collect the +100 CR supply crate on the map!', false, now);
      }
      // Inline function 'kotlin.collections.mutableListOf' call
      var remainingCrates = ArrayList_init_$Create$();
      var updatedPlayers = nextState.n9_1;
      var tmp17_iterator = nextState.p9_1.n();
      while (tmp17_iterator.o()) {
        var crate_0 = tmp17_iterator.p();
        var tmp$ret$7;
        $l$block: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var tmp0_iterator_0 = updatedPlayers.n();
          while (tmp0_iterator_0.o()) {
            var element = tmp0_iterator_0.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.tick.<anonymous>' call
            if ((element.nd_1 ? !element.vc_1 : false) ? GeoMath_instance.ye(element.yc_1, element.zc_1, crate_0.ek_1, crate_0.fk_1) <= 20.0 : false) {
              tmp$ret$7 = element;
              break $l$block;
            }
          }
          tmp$ret$7 = null;
        }
        var collector = tmp$ret$7;
        if (!(collector == null)) {
          var offset_0 = now.f6(nextState.q8_1);
          this.hh_1.k(new MatchEvent(offset_0, 'AIRDROP', collector.qc_1, null, crate_0.ek_1, crate_0.fk_1, 0.0, collector.qc_1 + ' claimed Airdrop (+' + crate_0.gk_1 + ' CR)!'));
          newAlerts = pushAlert(this, newAlerts, 'Airdrop Claimed', collector.qc_1 + ' gained +' + crate_0.gk_1 + ' CR!', false, now);
          // Inline function 'kotlin.collections.map' call
          var this_2 = updatedPlayers;
          // Inline function 'kotlin.collections.mapTo' call
          var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
          var tmp0_iterator_1 = this_2.n();
          while (tmp0_iterator_1.o()) {
            var item_0 = tmp0_iterator_1.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.tick.<anonymous>' call
            var tmp$ret$8 = item_0.pc_1 === collector.pc_1 ? item_0.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, item_0.id_1 + crate_0.gk_1 | 0, VOID, item_0.kd_1 + 50 | 0) : item_0;
            destination_0.k(tmp$ret$8);
          }
          updatedPlayers = destination_0;
        } else {
          remainingCrates.k(crate_0);
        }
      }
      nextState = nextState.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, updatedPlayers, VOID, remainingCrates);
    }
    var tmp_6;
    var containsArg = this.qh_1;
    if ((new Long(1, 0)).j5(containsArg) <= 0 ? containsArg.j5(now) < 0 : false) {
      tmp_6 = coerceIn_0(now.f6(this.qh_1), new Long(100, 0), new Long(3000, 0));
    } else {
      tmp_6 = new Long(1000, 0);
    }
    var elapsedTickMs = tmp_6;
    this.qh_1 = now;
    // Inline function 'kotlin.collections.mutableListOf' call
    var keptObjects = ArrayList_init_$Create$();
    var playersMut = toMutableList(nextState.n9_1);
    var tmp18_iterator = nextState.o9_1.n();
    while (tmp18_iterator.o()) {
      var obj = tmp18_iterator.p();
      switch (obj.oe_1.v5_1) {
        case 7:
          if (!obj.we_1 ? now.j5(obj.ve_1) >= 0 : false) {
            var offset_1 = now.f6(nextState.q8_1);
            this.hh_1.k(new MatchEvent(offset_1, 'NUKE', obj.qe_1, null, obj.re_1, obj.se_1, obj.te_1, obj.qe_1 + "'s Nuke detonated!"));
            newAlerts = pushAlert(this, newAlerts, 'NUKE DETONATED!', 'Blast cleared the ' + roundToInt(obj.te_1 * 3.28084) + ' ft impact zone!', true, now);
            // Inline function 'kotlin.collections.map' call
            var this_3 = playersMut;
            // Inline function 'kotlin.collections.mapTo' call
            var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
            var tmp0_iterator_2 = this_3.n();
            while (tmp0_iterator_2.o()) {
              var item_1 = tmp0_iterator_2.p();
              // Inline function 'com.seekzone.app.engine.GameEngine.tick.<anonymous>' call
              var tmp_7;
              if ((((((item_1.nd_1 ? !item_1.vc_1 : false) ? !(item_1.pc_1 === obj.pe_1) : false) ? !item_1.wc_1.gg() : false) ? item_1.sd_1.j5(new Long(0, 0)) <= 0 : false) ? item_1.rd_1.j5(now) < 0 : false) ? GeoMath_instance.ye(item_1.yc_1, item_1.zc_1, obj.re_1, obj.se_1) <= obj.te_1 : false) {
                this.hh_1.k(new MatchEvent(offset_1, 'TAG', obj.qe_1, item_1.qc_1, item_1.yc_1, item_1.zc_1, 0.0, item_1.qc_1 + ' was caught in Nuke blast!'));
                var tmp0_role = PlayerRole_ELIMINATED_getInstance();
                var tmp1_survivedMs = now.f6(nextState.q8_1);
                tmp_7 = item_1.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp0_role, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, false, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, now, tmp1_survivedMs);
              } else {
                tmp_7 = item_1;
              }
              var tmp$ret$12 = tmp_7;
              destination_1.k(tmp$ret$12);
            }
            playersMut = toMutableList(destination_1);
          } else if (now.j5(obj.ve_1) < 0) {
            keptObjects.k(obj);
          }

          break;
        case 2:
          if (now.j5(obj.ve_1) < 0) {
            var tmp$ret$16;
            $l$block_0: {
              // Inline function 'kotlin.collections.firstOrNull' call
              var tmp0_iterator_3 = playersMut.n();
              while (tmp0_iterator_3.o()) {
                var element_0 = tmp0_iterator_3.p();
                // Inline function 'com.seekzone.app.engine.GameEngine.tick.<anonymous>' call
                if ((((element_0.nd_1 ? !element_0.vc_1 : false) ? !(element_0.pc_1 === obj.pe_1) : false) ? element_0.qd_1.j5(now) < 0 : false) ? GeoMath_instance.ye(element_0.yc_1, element_0.zc_1, obj.re_1, obj.se_1) <= obj.te_1 : false) {
                  tmp$ret$16 = element_0;
                  break $l$block_0;
                }
              }
              tmp$ret$16 = null;
            }
            var intruder = tmp$ret$16;
            if (!(intruder == null) ? !obj.we_1 : false) {
              newAlerts = pushAlert(this, newAlerts, 'Proximity Alarm!', obj.qe_1 + "'s alarm tripped by " + intruder.qc_1 + '!', true, now);
              keptObjects.k(obj.jk(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, true));
            } else {
              keptObjects.k(obj);
            }
          }

          break;
        default:
          if (now.j5(obj.ve_1) < 0) {
            keptObjects.k(obj);
          }

          break;
      }
    }
    nextState = nextState.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, playersMut, keptObjects);
    var tmp$ret$17;
    $l$block_2: {
      // Inline function 'kotlin.collections.any' call
      var this_4 = nextState.n9_1;
      var tmp_8;
      if (isInterface(this_4, Collection)) {
        tmp_8 = this_4.v();
      } else {
        tmp_8 = false;
      }
      if (tmp_8) {
        tmp$ret$17 = false;
        break $l$block_2;
      }
      var tmp0_iterator_4 = this_4.n();
      while (tmp0_iterator_4.o()) {
        var element_1 = tmp0_iterator_4.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.tick.<anonymous>' call
        if ((element_1.nd_1 ? element_1.wc_1.gg() : false) ? element_1.wd_1.j5(now) > 0 : false) {
          tmp$ret$17 = true;
          break $l$block_2;
        }
      }
      tmp$ret$17 = false;
    }
    var anyHunterRevealing = tmp$ret$17;
    // Inline function 'kotlin.collections.mapNotNull' call
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var this_5 = nextState.n9_1;
    var destination_2 = ArrayList_init_$Create$();
    var tmp0_iterator_5 = this_5.n();
    while (tmp0_iterator_5.o()) {
      var element_2 = tmp0_iterator_5.p();
      // Inline function 'com.seekzone.app.engine.GameEngine.tick.<anonymous>' call
      if (((element_2.nd_1 ? element_2.wc_1.gg() : false) ? element_2.ud_1.j5(now) > 0 : false) ? !(element_2.vd_1 == null) : false) {
        destination_2.k(element_2);
      }
    }
    // Inline function 'kotlin.collections.mapNotNullTo' call
    var destination_3 = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var tmp0_iterator_6 = destination_2.n();
    while (tmp0_iterator_6.o()) {
      var element_3 = tmp0_iterator_6.p();
      // Inline function 'kotlin.collections.mapNotNullTo.<anonymous>' call
      // Inline function 'com.seekzone.app.engine.GameEngine.tick.<anonymous>' call
      var tmp0_safe_receiver = element_3.vd_1;
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        // Inline function 'kotlin.contracts.contract' call
        destination_3.k(tmp0_safe_receiver);
      }
    }
    var activeScannerTargets = toSet(destination_3);
    var tmp_9 = nextState;
    // Inline function 'kotlin.collections.map' call
    var this_6 = nextState.n9_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_4 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_6, 10));
    var tmp0_iterator_7 = this_6.n();
    while (tmp0_iterator_7.o()) {
      var item_2 = tmp0_iterator_7.p();
      // Inline function 'com.seekzone.app.engine.GameEngine.tick.<anonymous>' call
      var updated = item_2;
      if (updated.yd_1.j5(now) > 0) {
        var movedFromAnchor = GeoMath_instance.ye(updated.yc_1, updated.zc_1, updated.zd_1, updated.ae_1);
        if (movedFromAnchor > 20.0) {
          updated = updated.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, updated.yd_1.f5(elapsedTickMs));
        }
      }
      if (((updated.nd_1 ? !updated.vc_1 : false) ? !updated.wc_1.gg() : false) ? updated.qd_1.j5(now) <= 0 : false) {
        if (anyHunterRevealing ? true : activeScannerTargets.t(updated.pc_1)) {
          updated = updated.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, updated.yc_1, updated.zc_1, VOID, VOID, VOID, now);
        }
      }
      var tmp$ret$26 = updated;
      destination_4.k(tmp$ret$26);
    }
    nextState = tmp_9.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, destination_4);
    if (nextState.o8_1.equals(MatchPhase_ACTIVE_getInstance())) {
      var offset_2 = now.f6(nextState.q8_1);
      var useCustomPolygon = (cfg.la_1.equals(ZoneShape_CUSTOM_AREA_getInstance()) ? cfg.ma_1.s() >= 3 : false) ? nextState.t8_1 === 1 : false;
      this.rh_1 = this.rh_1.f5(elapsedTickMs);
      var countSecond = this.rh_1.j5(new Long(1000, 0)) >= 0;
      if (countSecond) {
        this.rh_1 = this.rh_1.i6(new Long(1000, 0));
      }
      var tmp_10 = nextState;
      // Inline function 'kotlin.collections.map' call
      var this_7 = nextState.n9_1;
      // Inline function 'kotlin.collections.mapTo' call
      var destination_5 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_7, 10));
      var tmp0_iterator_8 = this_7.n();
      while (tmp0_iterator_8.o()) {
        var item_3 = tmp0_iterator_8.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.tick.<anonymous>' call
        var tmp_11;
        if (!item_3.nd_1 ? true : item_3.vc_1) {
          tmp_11 = item_3.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, 0);
        } else {
          var tmp_12;
          if (useCustomPolygon) {
            tmp_12 = GeoMath_instance.lf(item_3.yc_1, item_3.zc_1, cfg.ma_1);
          } else {
            tmp_12 = GeoMath_instance.ye(item_3.yc_1, item_3.zc_1, nextState.v8_1, nextState.w8_1) <= nextState.x8_1;
          }
          var inside = tmp_12;
          var tmp_13;
          if (inside) {
            tmp_13 = item_3.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, 0);
          } else if (item_3.sd_1.j5(new Long(0, 0)) > 0) {
            var rem = coerceAtLeast_0(item_3.sd_1.f6(elapsedTickMs), new Long(0, 0));
            var tmp0_shieldUntil = rem.j5(new Long(0, 0)) > 0 ? now.f5(rem) : new Long(0, 0);
            tmp_13 = item_3.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp0_shieldUntil, rem, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, 0);
          } else if (item_3.rd_1.j5(now) > 0) {
            tmp_13 = item_3.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, 0);
          } else if (countSecond) {
            var sec = item_3.de_1 + 1 | 0;
            if (cfg.sb_1 ? (sec % 4 | 0) === 1 : false) {
              newAlerts = pushAlert(this, newAlerts, 'Out-of-Zone Ping', item_3.qc_1 + ' stepped outside the arena!', false, now);
            }
            var tmp_14;
            if (sec >= cfg.rb_1) {
              this.hh_1.k(new MatchEvent(offset_2, 'OUT_OF_ZONE', item_3.qc_1, null, item_3.yc_1, item_3.zc_1, 0.0, item_3.qc_1 + ' eliminated outside zone'));
              newAlerts = pushAlert(this, newAlerts, 'Out of Zone!', item_3.qc_1 + ' eliminated for leaving the zone!', true, now);
              var tmp1_role = PlayerRole_ELIMINATED_getInstance();
              tmp_14 = item_3.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp1_role, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, false, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, sec, VOID, VOID, VOID, VOID, VOID, VOID, VOID, now, offset_2);
            } else {
              tmp_14 = item_3.dh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, sec);
            }
            tmp_13 = tmp_14;
          } else {
            tmp_13 = item_3;
          }
          tmp_11 = tmp_13;
        }
        var tmp$ret$29 = tmp_11;
        destination_5.k(tmp$ret$29);
      }
      nextState = tmp_10.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, destination_5);
    }
    if (nextState.o8_1.equals(MatchPhase_ACTIVE_getInstance())) {
      var gutRadius = coerceAtLeast(cfg.ni(TacticalItemType_GUT_FEELING_getInstance()), 25.0);
      // Inline function 'kotlin.collections.forEach' call
      // Inline function 'kotlin.collections.filter' call
      // Inline function 'kotlin.collections.filterTo' call
      var this_8 = nextState.n9_1;
      var destination_6 = ArrayList_init_$Create$();
      var tmp0_iterator_9 = this_8.n();
      while (tmp0_iterator_9.o()) {
        var element_4 = tmp0_iterator_9.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.tick.<anonymous>' call
        if ((element_4.nd_1 ? !element_4.vc_1 : false) ? element_4.be_1.j5(now) > 0 : false) {
          destination_6.k(element_4);
        }
      }
      var tmp0_iterator_10 = destination_6.n();
      while (tmp0_iterator_10.o()) {
        var element_5 = tmp0_iterator_10.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.tick.<anonymous>' call
        var tmp$ret$44;
        $l$block_4: {
          // Inline function 'kotlin.collections.minByOrNull' call
          // Inline function 'kotlin.collections.filter' call
          // Inline function 'kotlin.collections.map' call
          // Inline function 'kotlin.collections.filter' call
          // Inline function 'kotlin.collections.filterTo' call
          var this_9 = nextState.n9_1;
          var destination_7 = ArrayList_init_$Create$();
          var tmp0_iterator_11 = this_9.n();
          while (tmp0_iterator_11.o()) {
            var element_6 = tmp0_iterator_11.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.tick.<anonymous>.<anonymous>' call
            if ((((element_6.nd_1 ? !element_6.vc_1 : false) ? !(element_6.pc_1 === element_5.pc_1) : false) ? element_6.wc_1.gg() : false) ? element_6.qd_1.j5(now) < 0 : false) {
              destination_7.k(element_6);
            }
          }
          // Inline function 'kotlin.collections.mapTo' call
          var destination_8 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_7, 10));
          var tmp0_iterator_12 = destination_7.n();
          while (tmp0_iterator_12.o()) {
            var item_4 = tmp0_iterator_12.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.tick.<anonymous>.<anonymous>' call
            var tmp$ret$38 = to(item_4, GeoMath_instance.ye(element_5.yc_1, element_5.zc_1, item_4.yc_1, item_4.zc_1));
            destination_8.k(tmp$ret$38);
          }
          // Inline function 'kotlin.collections.filterTo' call
          var destination_9 = ArrayList_init_$Create$();
          var tmp0_iterator_13 = destination_8.n();
          while (tmp0_iterator_13.o()) {
            var element_7 = tmp0_iterator_13.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.tick.<anonymous>.<anonymous>' call
            if (element_7.a5_1 <= gutRadius) {
              destination_9.k(element_7);
            }
          }
          var iterator = destination_9.n();
          if (!iterator.o()) {
            tmp$ret$44 = null;
            break $l$block_4;
          }
          var minElem = iterator.p();
          if (!iterator.o()) {
            tmp$ret$44 = minElem;
            break $l$block_4;
          }
          // Inline function 'com.seekzone.app.engine.GameEngine.tick.<anonymous>.<anonymous>' call
          var minValue = minElem.a5_1;
          do {
            var e = iterator.p();
            // Inline function 'com.seekzone.app.engine.GameEngine.tick.<anonymous>.<anonymous>' call
            var v = e.a5_1;
            if (compareTo(minValue, v) > 0) {
              minElem = e;
              minValue = v;
            }
          }
           while (iterator.o());
          tmp$ret$44 = minElem;
        }
        var nearHunter = tmp$ret$44;
        if (!(nearHunter == null)) {
          var tmp0_elvis_lhs = this.sh_1.f2(element_5.pc_1);
          var lastAlert = tmp0_elvis_lhs == null ? new Long(0, 0) : tmp0_elvis_lhs;
          if (now.f6(lastAlert).j5(new Long(8000, 0)) > 0) {
            // Inline function 'kotlin.collections.set' call
            var this_10 = this.sh_1;
            var key = element_5.pc_1;
            this_10.x1(key, now);
            newAlerts = pushAlert(this, newAlerts, 'Gut Feeling (' + element_5.qc_1 + ')', nearHunter.z4_1.qc_1 + ' is ' + roundToInt(nearHunter.a5_1) + 'm away!', true, now);
          }
        }
      }
    }
    if (nextState.o8_1.equals(MatchPhase_ACTIVE_getInstance())) {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'com.seekzone.app.engine.GameEngine.tick.<anonymous>' call
      var name_for_destructuring_parameter_0_fjsvno = tickAutoTagAndDisputes(this, nextState, now);
      var st = name_for_destructuring_parameter_0_fjsvno.b5();
      var alert = name_for_destructuring_parameter_0_fjsvno.c5();
      if (!(alert == null))
        newAlerts = pushAlert(this, newAlerts, alert.lk_1, alert.mk_1, alert.nk_1, now);
      nextState = st;
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'com.seekzone.app.engine.GameEngine.tick.<anonymous>' call
      var name_for_destructuring_parameter_0_fjsvno_0 = tickSpecialModes(this, nextState, now);
      var st_0 = name_for_destructuring_parameter_0_fjsvno_0.b5();
      var alert_0 = name_for_destructuring_parameter_0_fjsvno_0.c5();
      if (!(alert_0 == null))
        newAlerts = pushAlert(this, newAlerts, alert_0.lk_1, alert_0.mk_1, alert_0.nk_1, now);
      nextState = st_0;
    }
    if (now.f6(this.kh_1).j5(new Long(750, 0)) >= 0) {
      recordTrackSample(this, nextState, now);
    }
    var tmp22_$this = nextState;
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var this_11 = newAlerts;
    var destination_10 = ArrayList_init_$Create$();
    var tmp0_iterator_14 = this_11.n();
    while (tmp0_iterator_14.o()) {
      var element_8 = tmp0_iterator_14.p();
      // Inline function 'com.seekzone.app.engine.GameEngine.tick.<anonymous>' call
      if (now.f6(element_8.ok_1).j5(new Long(14000, 0)) < 0) {
        destination_10.k(element_8);
      }
    }
    var tmp23_alerts = takeLast(destination_10, 5);
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var this_12 = nextState.z9_1;
    var destination_11 = ArrayList_init_$Create$();
    var tmp0_iterator_15 = this_12.n();
    while (tmp0_iterator_15.o()) {
      var element_9 = tmp0_iterator_15.p();
      // Inline function 'com.seekzone.app.engine.GameEngine.tick.<anonymous>' call
      if (element_9.bk_1.j5(now) > 0) {
        destination_11.k(element_9);
      }
    }
    // Inline function 'kotlin.Long.plus' call
    var tmp25_sequence = nextState.ea_1.f5(toLong(1));
    nextState = tmp22_$this.eh(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, destination_11, tmp23_alerts, VOID, VOID, VOID, tmp25_sequence);
    nextState = evaluateWinConditions(this, nextState, now);
    this.fh_1 = nextState;
    return this.fh_1;
  };
  protoOf(GameEngine).tj = function (now) {
    if (this.fh_1.o8_1.equals(MatchPhase_ENDED_getInstance()))
      return this.fh_1;
    this.fh_1 = finishMatch(this, this.fh_1, 'Match Concluded', 'Host ended the match.', now);
    return this.fh_1;
  };
  protoOf(GameEngine).pk = function (now) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.maxByOrNull' call
      var iterator = this.fh_1.n9_1.n();
      if (!iterator.o()) {
        tmp$ret$0 = null;
        break $l$block_0;
      }
      var maxElem = iterator.p();
      if (!iterator.o()) {
        tmp$ret$0 = maxElem;
        break $l$block_0;
      }
      // Inline function 'com.seekzone.app.engine.GameEngine.buildMatchRecord.<anonymous>' call
      var maxValue = maxElem.kd_1;
      do {
        var e = iterator.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.buildMatchRecord.<anonymous>' call
        var v = e.kd_1;
        if (compareTo(maxValue, v) < 0) {
          maxElem = e;
          maxValue = v;
        }
      }
       while (iterator.o());
      tmp$ret$0 = maxElem;
    }
    var topScore = tmp$ret$0;
    var tmp$ret$3;
    $l$block_2: {
      // Inline function 'kotlin.collections.maxByOrNull' call
      var iterator_0 = this.fh_1.n9_1.n();
      if (!iterator_0.o()) {
        tmp$ret$3 = null;
        break $l$block_2;
      }
      var maxElem_0 = iterator_0.p();
      if (!iterator_0.o()) {
        tmp$ret$3 = maxElem_0;
        break $l$block_2;
      }
      // Inline function 'com.seekzone.app.engine.GameEngine.buildMatchRecord.<anonymous>' call
      var maxValue_0 = maxElem_0.ld_1;
      do {
        var e_0 = iterator_0.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.buildMatchRecord.<anonymous>' call
        var v_0 = e_0.ld_1;
        if (compareTo(maxValue_0, v_0) < 0) {
          maxElem_0 = e_0;
          maxValue_0 = v_0;
        }
      }
       while (iterator_0.o());
      tmp$ret$3 = maxElem_0;
    }
    var topWalker = tmp$ret$3;
    var tmp$ret$9;
    $l$block_4: {
      // Inline function 'kotlin.collections.minByOrNull' call
      // Inline function 'kotlin.collections.filter' call
      // Inline function 'kotlin.collections.filterTo' call
      var this_0 = this.fh_1.n9_1;
      var destination = ArrayList_init_$Create$();
      var tmp0_iterator = this_0.n();
      while (tmp0_iterator.o()) {
        var element = tmp0_iterator.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.buildMatchRecord.<anonymous>' call
        if (element.md_1 < 9000.0) {
          destination.k(element);
        }
      }
      var iterator_1 = destination.n();
      if (!iterator_1.o()) {
        tmp$ret$9 = null;
        break $l$block_4;
      }
      var minElem = iterator_1.p();
      if (!iterator_1.o()) {
        tmp$ret$9 = minElem;
        break $l$block_4;
      }
      // Inline function 'com.seekzone.app.engine.GameEngine.buildMatchRecord.<anonymous>' call
      var minValue = minElem.md_1;
      do {
        var e_1 = iterator_1.p();
        // Inline function 'com.seekzone.app.engine.GameEngine.buildMatchRecord.<anonymous>' call
        var v_1 = e_1.md_1;
        if (compareTo(minValue, v_1) > 0) {
          minElem = e_1;
          minValue = v_1;
        }
      }
       while (iterator_1.o());
      tmp$ret$9 = minElem;
    }
    var closestCall = tmp$ret$9;
    // Inline function 'kotlin.text.ifBlank' call
    // Inline function 'kotlin.collections.buildList' call
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'kotlin.collections.buildListInternal' call
    // Inline function 'kotlin.apply' call
    var this_1 = ArrayList_init_$Create$();
    // Inline function 'kotlin.contracts.contract' call
    // Inline function 'com.seekzone.app.engine.GameEngine.buildMatchRecord.<anonymous>' call
    if (!(topScore == null)) {
      this_1.k(topScore.qc_1 + ' (' + topScore.kd_1 + ' pts)');
    }
    if (!(topWalker == null) ? topWalker.ld_1 > 5.0 : false) {
      this_1.k('Runner: ' + topWalker.qc_1 + ' (' + roundToInt(topWalker.ld_1 * 3.28084) + ' ft)');
    }
    if (!(closestCall == null)) {
      this_1.k('Closest Call: ' + closestCall.qc_1 + ' (' + roundToInt(closestCall.md_1 * 3.28084) + ' ft)');
    }
    var tmp$ret$14 = this_1.n2();
    var this_2 = joinToString(tmp$ret$14, ' \u2022 ');
    var tmp;
    if (isBlank(this_2)) {
      // Inline function 'com.seekzone.app.engine.GameEngine.buildMatchRecord.<anonymous>' call
      tmp = 'All Players';
    } else {
      tmp = this_2;
    }
    var mvpParts = tmp;
    var tmp_0 = this.fh_1.m8_1;
    var tmp_1 = this.fh_1.n8_1.fa_1;
    var tmp_2 = this.fh_1.n8_1.ha_1;
    // Inline function 'kotlin.takeIf' call
    var this_3 = this.fh_1.q8_1;
    // Inline function 'kotlin.contracts.contract' call
    var tmp_3;
    // Inline function 'com.seekzone.app.engine.GameEngine.buildMatchRecord.<anonymous>' call
    if (this_3.j5(new Long(0, 0)) > 0) {
      tmp_3 = this_3;
    } else {
      tmp_3 = null;
    }
    var tmp0_elvis_lhs = tmp_3;
    var tmp_4 = tmp0_elvis_lhs == null ? now : tmp0_elvis_lhs;
    // Inline function 'kotlin.takeIf' call
    var this_4 = this.fh_1.q8_1;
    // Inline function 'kotlin.contracts.contract' call
    var tmp_5;
    // Inline function 'com.seekzone.app.engine.GameEngine.buildMatchRecord.<anonymous>' call
    if (this_4.j5(new Long(0, 0)) > 0) {
      tmp_5 = this_4;
    } else {
      tmp_5 = null;
    }
    var tmp1_elvis_lhs = tmp_5;
    var tmp_6 = coerceAtLeast_0(now.f6(tmp1_elvis_lhs == null ? now : tmp1_elvis_lhs), new Long(1000, 0));
    var tmp_7 = this.fh_1.n8_1.ja_1;
    var tmp_8 = this.fh_1.n8_1.ka_1;
    var tmp_9 = this.fh_1.n8_1.na_1;
    var tmp_10 = this.fh_1.n8_1.la_1;
    var tmp_11 = this.fh_1.n8_1.ma_1;
    // Inline function 'kotlin.text.ifBlank' call
    var this_5 = this.fh_1.ba_1;
    var tmp_12;
    if (isBlank(this_5)) {
      // Inline function 'com.seekzone.app.engine.GameEngine.buildMatchRecord.<anonymous>' call
      tmp_12 = 'Match Finished';
    } else {
      tmp_12 = this_5;
    }
    var tmp$ret$22 = tmp_12;
    return new MatchRecord(tmp_0, tmp_1, tmp_2, tmp_4, tmp_6, tmp_7, tmp_8, tmp_9, tmp_10, tmp_11, tmp$ret$22, this.fh_1.ca_1, mvpParts, this.fh_1.n9_1, toList(this.gh_1), toList(this.hh_1), toList(this.ih_1));
  };
  protoOf(GameEngine).qk = function (now, $super) {
    now = now === VOID ? nowMs() : now;
    return $super === VOID ? this.pk(now) : $super.pk.call(this, now);
  };
  var GameMode_HIDE_AND_SEEK_instance;
  var GameMode_STATIC_ARENA_instance;
  var GameMode_ZOMBIE_INFECTION_instance;
  var GameMode_CAPTURE_THE_FLAG_instance;
  var GameMode_ASSASSIN_instance;
  var GameMode_FREEZE_TAG_instance;
  var GameMode_BOMB_TAG_instance;
  var GameMode_MR_X_HUNT_instance;
  var GameMode_SARDINES_instance;
  var GameMode_MURDER_MYSTERY_instance;
  var GameMode_METEOR_ESCAPE_instance;
  function valueOf(value) {
    switch (value) {
      case 'HIDE_AND_SEEK':
        return GameMode_HIDE_AND_SEEK_getInstance();
      case 'STATIC_ARENA':
        return GameMode_STATIC_ARENA_getInstance();
      case 'ZOMBIE_INFECTION':
        return GameMode_ZOMBIE_INFECTION_getInstance();
      case 'CAPTURE_THE_FLAG':
        return GameMode_CAPTURE_THE_FLAG_getInstance();
      case 'ASSASSIN':
        return GameMode_ASSASSIN_getInstance();
      case 'FREEZE_TAG':
        return GameMode_FREEZE_TAG_getInstance();
      case 'BOMB_TAG':
        return GameMode_BOMB_TAG_getInstance();
      case 'MR_X_HUNT':
        return GameMode_MR_X_HUNT_getInstance();
      case 'SARDINES':
        return GameMode_SARDINES_getInstance();
      case 'MURDER_MYSTERY':
        return GameMode_MURDER_MYSTERY_getInstance();
      case 'METEOR_ESCAPE':
        return GameMode_METEOR_ESCAPE_getInstance();
      default:
        GameMode_initEntries();
        THROW_IAE('No enum constant value.');
        break;
    }
  }
  var GameMode_entriesInitialized;
  function GameMode_initEntries() {
    if (GameMode_entriesInitialized)
      return Unit_instance;
    GameMode_entriesInitialized = true;
    GameMode_HIDE_AND_SEEK_instance = new GameMode('HIDE_AND_SEEK', 0, 'HIDE & SEEK', 'The classic hide and seek game.', 'Hiders scatter and stay hidden inside a shrinking GPS zone while Seekers track pings and hunt everyone down.', new Long(-50384, 0), 5, true, 30, 20);
    GameMode_STATIC_ARENA_instance = new GameMode('STATIC_ARENA', 1, 'STATIC ARENA', 'Fixed zone boundary with no shrinking.', 'Classic tactical hide and seek inside a fixed play boundary with zone stages set to 1 (no shrinking).', new Long(-16718475, 0), 1, true, 30, 25);
    GameMode_ZOMBIE_INFECTION_instance = new GameMode('ZOMBIE_INFECTION', 2, 'ZOMBIE APOCALYPSE', 'Seekers are Zombies. Tagged players become Zombies.', 'Patient Zero hunts Survivors. Every tag turns a Survivor into a Zombie unless Survivors enable and reach The Cure.', new Long(-8986624, 0), 3, true, 30, 20);
    GameMode_CAPTURE_THE_FLAG_instance = new GameMode('CAPTURE_THE_FLAG', 3, 'CAPTURE THE FLAG', 'Two squads infiltrate & capture rival flags.', 'Red and Blue teams guard their Flag Base while sneaking into enemy territory to capture the rival flag and bring it home.', new Long(-14059009, 0), 1, false, 30, 20);
    GameMode_ASSASSIN_instance = new GameMode('ASSASSIN', 4, 'ASSASSIN MODE', 'Free for all. Eliminate your secret target to inherit theirs.', 'Every player is assigned one secret target. Eliminate your target to inherit theirs. Last player standing wins.', new Long(-53675, 0), 5, false, 30, 20);
    GameMode_FREEZE_TAG_instance = new GameMode('FREEZE_TAG', 5, 'FREEZE TAG', 'Tagged hiders freeze until teammates thaw them.', 'Tagged Hiders freeze in place with revealed GPS coordinates until an unfrozen teammate physically reaches them to thaw.', new Long(-13058568, 0), 3, true, 30, 20);
    GameMode_BOMB_TAG_instance = new GameMode('BOMB_TAG', 6, 'BOMB TAG', 'Pass the ticking bomb before time expires.', 'High-stakes hot potato! Tag another player within tag range to pass the ticking bomb before its fuse hits zero.', new Long(-38144, 0), 3, false, 15, 15);
    GameMode_MR_X_HUNT_instance = new GameMode('MR_X_HUNT', 7, 'MR. X HUNT', 'Mr. X tracks Detectives live vs periodic pings.', 'Mr. X sees all Detectives live in real time, while Detectives only receive periodic radar pings to corner Mr. X.', new Long(-5745161, 0), 3, true, 45, 30);
    GameMode_SARDINES_instance = new GameMode('SARDINES', 8, 'SARDINES', 'One player hides; finders join the spot.', 'Reverse hide & seek! One Master Hider conceals themselves while everyone searches. Finders join them until one searcher remains.', new Long(-15419226, 0), 3, false, 45, 20);
    GameMode_MURDER_MYSTERY_instance = new GameMode('MURDER_MYSTERY', 9, 'MURDER MYSTERY', 'Complete GPS tasks & expose the secret Murderer.', 'A secret Murderer stalks Innocents who complete GPS tasks for clues. Wrong accusations eliminate both players!', new Long(-2024120, 0), 2, true, 15, 20);
    GameMode_METEOR_ESCAPE_instance = new GameMode('METEOR_ESCAPE', 10, 'METEOR ESCAPE', 'Dodge incoming meteor blast zones across the map.', 'Pure survival! Simulated meteors strike across the zone with warning countdowns\u2014stay moving and outlast everyone.', new Long(-680437, 0), 5, false, 10, 15);
  }
  function GameMode(name, ordinal, displayName, shortTagline, summary, accentColorHex, defaultShrinkingStages, supportsSecretRoles, defaultHidingSeconds, defaultMatchMinutes) {
    Enum.call(this, name, ordinal);
    this.ti_1 = displayName;
    this.ui_1 = shortTagline;
    this.vi_1 = summary;
    this.wi_1 = accentColorHex;
    this.xi_1 = defaultShrinkingStages;
    this.yi_1 = supportsSecretRoles;
    this.zi_1 = defaultHidingSeconds;
    this.aj_1 = defaultMatchMinutes;
  }
  var PlayerRole_HIDER_instance;
  var PlayerRole_SEEKER_instance;
  var PlayerRole_PATIENT_ZERO_instance;
  var PlayerRole_ZOMBIE_instance;
  var PlayerRole_SURVIVOR_instance;
  var PlayerRole_RED_TEAM_instance;
  var PlayerRole_BLUE_TEAM_instance;
  var PlayerRole_ASSASSIN_instance;
  var PlayerRole_FROZEN_instance;
  var PlayerRole_BOMB_CARRIER_instance;
  var PlayerRole_MR_X_instance;
  var PlayerRole_DETECTIVE_instance;
  var PlayerRole_MURDERER_instance;
  var PlayerRole_SHERIFF_instance;
  var PlayerRole_INNOCENT_instance;
  var PlayerRole_SARDINE_HIDER_instance;
  var PlayerRole_SARDINE_FOUND_instance;
  var PlayerRole_ELIMINATED_instance;
  var PlayerRole_SPECTATOR_instance;
  function valueOf_0(value) {
    switch (value) {
      case 'HIDER':
        return PlayerRole_HIDER_getInstance();
      case 'SEEKER':
        return PlayerRole_SEEKER_getInstance();
      case 'PATIENT_ZERO':
        return PlayerRole_PATIENT_ZERO_getInstance();
      case 'ZOMBIE':
        return PlayerRole_ZOMBIE_getInstance();
      case 'SURVIVOR':
        return PlayerRole_SURVIVOR_getInstance();
      case 'RED_TEAM':
        return PlayerRole_RED_TEAM_getInstance();
      case 'BLUE_TEAM':
        return PlayerRole_BLUE_TEAM_getInstance();
      case 'ASSASSIN':
        return PlayerRole_ASSASSIN_getInstance();
      case 'FROZEN':
        return PlayerRole_FROZEN_getInstance();
      case 'BOMB_CARRIER':
        return PlayerRole_BOMB_CARRIER_getInstance();
      case 'MR_X':
        return PlayerRole_MR_X_getInstance();
      case 'DETECTIVE':
        return PlayerRole_DETECTIVE_getInstance();
      case 'MURDERER':
        return PlayerRole_MURDERER_getInstance();
      case 'SHERIFF':
        return PlayerRole_SHERIFF_getInstance();
      case 'INNOCENT':
        return PlayerRole_INNOCENT_getInstance();
      case 'SARDINE_HIDER':
        return PlayerRole_SARDINE_HIDER_getInstance();
      case 'SARDINE_FOUND':
        return PlayerRole_SARDINE_FOUND_getInstance();
      case 'ELIMINATED':
        return PlayerRole_ELIMINATED_getInstance();
      case 'SPECTATOR':
        return PlayerRole_SPECTATOR_getInstance();
      default:
        PlayerRole_initEntries();
        THROW_IAE('No enum constant value.');
        break;
    }
  }
  var PlayerRole_entriesInitialized;
  function PlayerRole_initEntries() {
    if (PlayerRole_entriesInitialized)
      return Unit_instance;
    PlayerRole_entriesInitialized = true;
    PlayerRole_HIDER_instance = new PlayerRole('HIDER', 0, 'Hider', new Long(-16718475, 0));
    PlayerRole_SEEKER_instance = new PlayerRole('SEEKER', 1, 'Seeker', new Long(-50384, 0));
    PlayerRole_PATIENT_ZERO_instance = new PlayerRole('PATIENT_ZERO', 2, 'Patient Zero', new Long(-8986624, 0));
    PlayerRole_ZOMBIE_instance = new PlayerRole('ZOMBIE', 3, 'Zombie', new Long(-8986624, 0));
    PlayerRole_SURVIVOR_instance = new PlayerRole('SURVIVOR', 4, 'Survivor', new Long(-13058568, 0));
    PlayerRole_RED_TEAM_instance = new PlayerRole('RED_TEAM', 5, 'Red Squad', new Long(-50384, 0));
    PlayerRole_BLUE_TEAM_instance = new PlayerRole('BLUE_TEAM', 6, 'Blue Squad', new Long(-14059009, 0));
    PlayerRole_ASSASSIN_instance = new PlayerRole('ASSASSIN', 7, 'Assassin', new Long(-53675, 0));
    PlayerRole_FROZEN_instance = new PlayerRole('FROZEN', 8, 'Frozen', new Long(-9967367, 0));
    PlayerRole_BOMB_CARRIER_instance = new PlayerRole('BOMB_CARRIER', 9, 'Bomb Carrier', new Long(-38144, 0));
    PlayerRole_MR_X_instance = new PlayerRole('MR_X', 10, 'Mr. X', new Long(-5745161, 0));
    PlayerRole_DETECTIVE_instance = new PlayerRole('DETECTIVE', 11, 'Detective', new Long(-13058568, 0));
    PlayerRole_MURDERER_instance = new PlayerRole('MURDERER', 12, 'Murderer', new Long(-1096636, 0));
    PlayerRole_SHERIFF_instance = new PlayerRole('SHERIFF', 13, 'Sheriff', new Long(-278748, 0));
    PlayerRole_INNOCENT_instance = new PlayerRole('INNOCENT', 14, 'Innocent', new Long(-16718475, 0));
    PlayerRole_SARDINE_HIDER_instance = new PlayerRole('SARDINE_HIDER', 15, 'Master Hider', new Long(-16718475, 0));
    PlayerRole_SARDINE_FOUND_instance = new PlayerRole('SARDINE_FOUND', 16, 'Joined Hider', new Long(-13773633, 0));
    PlayerRole_ELIMINATED_instance = new PlayerRole('ELIMINATED', 17, 'Eliminated', new Long(-10193781, 0));
    PlayerRole_SPECTATOR_instance = new PlayerRole('SPECTATOR', 18, 'Spectator', new Long(-7035976, 0));
  }
  function PlayerRole(name, ordinal, label, colorHex) {
    Enum.call(this, name, ordinal);
    this.eg_1 = label;
    this.fg_1 = colorHex;
  }
  protoOf(PlayerRole).gg = function () {
    return setOf([PlayerRole_SEEKER_getInstance(), PlayerRole_PATIENT_ZERO_getInstance(), PlayerRole_ZOMBIE_getInstance(), PlayerRole_DETECTIVE_getInstance(), PlayerRole_MURDERER_getInstance(), PlayerRole_BOMB_CARRIER_getInstance(), PlayerRole_ASSASSIN_getInstance()]).t(this);
  };
  var ItemSide_SEEKER_instance;
  var ItemSide_HIDER_instance;
  var ItemSide_entriesInitialized;
  function ItemSide_initEntries() {
    if (ItemSide_entriesInitialized)
      return Unit_instance;
    ItemSide_entriesInitialized = true;
    ItemSide_SEEKER_instance = new ItemSide('SEEKER', 0);
    ItemSide_HIDER_instance = new ItemSide('HIDER', 1);
  }
  function ItemSide(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var TacticalItemType_PING_instance;
  var TacticalItemType_SCANNER_instance;
  var TacticalItemType_PROXIMITY_ALARM_instance;
  var TacticalItemType_GHOST_MODE_instance;
  var TacticalItemType_ZONE_MOVER_instance;
  var TacticalItemType_TRACKER_instance;
  var TacticalItemType_REVEAL_instance;
  var TacticalItemType_NUKE_instance;
  var TacticalItemType_SMOKE_BOMB_instance;
  var TacticalItemType_SIXTH_SENSE_instance;
  var TacticalItemType_ZONE_SHIELD_instance;
  var TacticalItemType_DECOY_instance;
  var TacticalItemType_GUT_FEELING_instance;
  var TacticalItemType_CAMOUFLAGE_instance;
  var TacticalItemType_FREEZE_instance;
  var TacticalItemType_UNDERCOVER_instance;
  function values() {
    return [TacticalItemType_PING_getInstance(), TacticalItemType_SCANNER_getInstance(), TacticalItemType_PROXIMITY_ALARM_getInstance(), TacticalItemType_GHOST_MODE_getInstance(), TacticalItemType_ZONE_MOVER_getInstance(), TacticalItemType_TRACKER_getInstance(), TacticalItemType_REVEAL_getInstance(), TacticalItemType_NUKE_getInstance(), TacticalItemType_SMOKE_BOMB_getInstance(), TacticalItemType_SIXTH_SENSE_getInstance(), TacticalItemType_ZONE_SHIELD_getInstance(), TacticalItemType_DECOY_getInstance(), TacticalItemType_GUT_FEELING_getInstance(), TacticalItemType_CAMOUFLAGE_getInstance(), TacticalItemType_FREEZE_getInstance(), TacticalItemType_UNDERCOVER_getInstance()];
  }
  function valueOf_1(value) {
    switch (value) {
      case 'PING':
        return TacticalItemType_PING_getInstance();
      case 'SCANNER':
        return TacticalItemType_SCANNER_getInstance();
      case 'PROXIMITY_ALARM':
        return TacticalItemType_PROXIMITY_ALARM_getInstance();
      case 'GHOST_MODE':
        return TacticalItemType_GHOST_MODE_getInstance();
      case 'ZONE_MOVER':
        return TacticalItemType_ZONE_MOVER_getInstance();
      case 'TRACKER':
        return TacticalItemType_TRACKER_getInstance();
      case 'REVEAL':
        return TacticalItemType_REVEAL_getInstance();
      case 'NUKE':
        return TacticalItemType_NUKE_getInstance();
      case 'SMOKE_BOMB':
        return TacticalItemType_SMOKE_BOMB_getInstance();
      case 'SIXTH_SENSE':
        return TacticalItemType_SIXTH_SENSE_getInstance();
      case 'ZONE_SHIELD':
        return TacticalItemType_ZONE_SHIELD_getInstance();
      case 'DECOY':
        return TacticalItemType_DECOY_getInstance();
      case 'GUT_FEELING':
        return TacticalItemType_GUT_FEELING_getInstance();
      case 'CAMOUFLAGE':
        return TacticalItemType_CAMOUFLAGE_getInstance();
      case 'FREEZE':
        return TacticalItemType_FREEZE_getInstance();
      case 'UNDERCOVER':
        return TacticalItemType_UNDERCOVER_getInstance();
      default:
        TacticalItemType_initEntries();
        THROW_IAE('No enum constant value.');
        break;
    }
  }
  function get_entries() {
    if ($ENTRIES == null)
      $ENTRIES = enumEntries(values());
    return $ENTRIES;
  }
  var TacticalItemType_entriesInitialized;
  function TacticalItemType_initEntries() {
    if (TacticalItemType_entriesInitialized)
      return Unit_instance;
    TacticalItemType_entriesInitialized = true;
    TacticalItemType_PING_instance = new TacticalItemType('PING', 0, 'PING', 'Reveals distance to nearest hider (not direction)', 20, 5, 30, 0.0, ItemSide_SEEKER_getInstance(), new Long(-50384, 0));
    TacticalItemType_SCANNER_instance = new TacticalItemType('SCANNER', 1, 'SCANNER', 'Highlights a 328 ft circle around a random hider for 30s', 50, 30, 60, 100.0, ItemSide_SEEKER_getInstance(), new Long(-50384, 0));
    TacticalItemType_PROXIMITY_ALARM_instance = new TacticalItemType('PROXIMITY_ALARM', 2, 'PROX. ALARM', 'Place a trap. Alert if hider within 82 ft', 50, 180, 40, 25.0, ItemSide_SEEKER_getInstance(), new Long(-50384, 0));
    TacticalItemType_GHOST_MODE_instance = new TacticalItemType('GHOST_MODE', 3, 'GHOST', 'Stop your next ping from being broadcasted', 80, 45, 75, 0.0, ItemSide_SEEKER_getInstance(), new Long(-50384, 0));
    TacticalItemType_ZONE_MOVER_instance = new TacticalItemType('ZONE_MOVER', 4, 'ZONE SHRINK', 'Immediately shrinks the red zone by 50 ft', 100, 0, 120, 15.24, ItemSide_SEEKER_getInstance(), new Long(-50384, 0));
    TacticalItemType_TRACKER_instance = new TacticalItemType('TRACKER', 5, 'TRACK', "Shows the nearest moving hider's path for 15s", 120, 15, 60, 0.0, ItemSide_SEEKER_getInstance(), new Long(-50384, 0));
    TacticalItemType_REVEAL_instance = new TacticalItemType('REVEAL', 6, 'REVEAL', 'Show ALL hiders for 5 seconds', 150, 5, 90, 0.0, ItemSide_SEEKER_getInstance(), new Long(-50384, 0));
    TacticalItemType_NUKE_instance = new TacticalItemType('NUKE', 7, 'NUKE', 'Hiders within 98 ft are out after 30s', 200, 30, 150, 30.0, ItemSide_SEEKER_getInstance(), new Long(-50384, 0));
    TacticalItemType_SMOKE_BOMB_instance = new TacticalItemType('SMOKE_BOMB', 8, 'SMOKE BOMB', 'Next ping shows you only as a 492 ft circle', 70, 45, 60, 150.0, ItemSide_HIDER_getInstance(), new Long(-16718229, 0));
    TacticalItemType_SIXTH_SENSE_instance = new TacticalItemType('SIXTH_SENSE', 9, 'SIXTH SENSE', 'Shows direction of nearest seeker (30s)', 80, 30, 60, 0.0, ItemSide_HIDER_getInstance(), new Long(-16718229, 0));
    TacticalItemType_ZONE_SHIELD_instance = new TacticalItemType('ZONE_SHIELD', 10, 'ZONE SHIELD', '30s outside the zone; only ticks while outside', 100, 30, 75, 0.0, ItemSide_HIDER_getInstance(), new Long(-16718229, 0));
    TacticalItemType_DECOY_instance = new TacticalItemType('DECOY', 11, 'DECOY', 'Drop a fake version of you at a spot you pick (10s)', 100, 10, 45, 60.0, ItemSide_HIDER_getInstance(), new Long(-16718229, 0));
    TacticalItemType_GUT_FEELING_instance = new TacticalItemType('GUT_FEELING', 12, 'GUT FEELING', 'Warns once when a seeker comes within 328 ft', 120, 90, 60, 100.0, ItemSide_HIDER_getInstance(), new Long(-16718229, 0));
    TacticalItemType_CAMOUFLAGE_instance = new TacticalItemType('CAMOUFLAGE', 13, 'CAMOUFLAGE', 'Skip the next automatic location ping', 150, 45, 90, 0.0, ItemSide_HIDER_getInstance(), new Long(-16718229, 0));
    TacticalItemType_FREEZE_instance = new TacticalItemType('FREEZE', 14, 'FREEZE', 'Freezes seekers within 656 ft for 20s; leaving their spot stops the timer', 200, 20, 90, 200.0, ItemSide_HIDER_getInstance(), new Long(-16718229, 0));
    TacticalItemType_UNDERCOVER_instance = new TacticalItemType('UNDERCOVER', 15, 'UNDERCOVER', 'Seekers see you as one of them for 90s, you see them live', 150, 90, 120, 0.0, ItemSide_HIDER_getInstance(), new Long(-16718229, 0));
  }
  var $ENTRIES;
  function TacticalItemType(name, ordinal, displayName, description, creditCost, durationSec, cooldownSec, radiusMeters, side, accentHex) {
    Enum.call(this, name, ordinal);
    this.lg_1 = displayName;
    this.mg_1 = description;
    this.ng_1 = creditCost;
    this.og_1 = durationSec;
    this.pg_1 = cooldownSec;
    this.qg_1 = radiusMeters;
    this.rg_1 = side;
    this.sg_1 = accentHex;
  }
  var TaggingMethod_DISTANCE_instance;
  var TaggingMethod_PIN_instance;
  var TaggingMethod_AUTO_instance;
  function valueOf_2(value) {
    switch (value) {
      case 'DISTANCE':
        return TaggingMethod_DISTANCE_getInstance();
      case 'PIN':
        return TaggingMethod_PIN_getInstance();
      case 'AUTO':
        return TaggingMethod_AUTO_getInstance();
      default:
        TaggingMethod_initEntries();
        THROW_IAE('No enum constant value.');
        break;
    }
  }
  var TaggingMethod_entriesInitialized;
  function TaggingMethod_initEntries() {
    if (TaggingMethod_entriesInitialized)
      return Unit_instance;
    TaggingMethod_entriesInitialized = true;
    TaggingMethod_DISTANCE_instance = new TaggingMethod('DISTANCE', 0, 'DISTANCE', 'Tap TAG on screen when physically within tag distance.');
    TaggingMethod_PIN_instance = new TaggingMethod('PIN', 1, 'PIN', "Enter the caught player's 4-digit Tag PIN to confirm capture.");
    TaggingMethod_AUTO_instance = new TaggingMethod('AUTO', 2, 'AUTO', 'Automatic proximity tagging when within tag distance.');
  }
  function TaggingMethod(name, ordinal, displayName, description) {
    Enum.call(this, name, ordinal);
    this.tk_1 = displayName;
    this.uk_1 = description;
  }
  var CreditsMode_REFILL_instance;
  var CreditsMode_FIXED_instance;
  function valueOf_3(value) {
    switch (value) {
      case 'REFILL':
        return CreditsMode_REFILL_getInstance();
      case 'FIXED':
        return CreditsMode_FIXED_getInstance();
      default:
        CreditsMode_initEntries();
        THROW_IAE('No enum constant value.');
        break;
    }
  }
  var CreditsMode_entriesInitialized;
  function CreditsMode_initEntries() {
    if (CreditsMode_entriesInitialized)
      return Unit_instance;
    CreditsMode_entriesInitialized = true;
    CreditsMode_REFILL_instance = new CreditsMode('REFILL', 0, 'Refill');
    CreditsMode_FIXED_instance = new CreditsMode('FIXED', 1, 'Fixed');
  }
  function CreditsMode(name, ordinal, displayName) {
    Enum.call(this, name, ordinal);
    this.xk_1 = displayName;
  }
  var ZoneShape_CIRCLE_instance;
  var ZoneShape_CUSTOM_AREA_instance;
  function valueOf_4(value) {
    switch (value) {
      case 'CIRCLE':
        return ZoneShape_CIRCLE_getInstance();
      case 'CUSTOM_AREA':
        return ZoneShape_CUSTOM_AREA_getInstance();
      default:
        ZoneShape_initEntries();
        THROW_IAE('No enum constant value.');
        break;
    }
  }
  var ZoneShape_entriesInitialized;
  function ZoneShape_initEntries() {
    if (ZoneShape_entriesInitialized)
      return Unit_instance;
    ZoneShape_entriesInitialized = true;
    ZoneShape_CIRCLE_instance = new ZoneShape('CIRCLE', 0, 'CIRCLE');
    ZoneShape_CUSTOM_AREA_instance = new ZoneShape('CUSTOM_AREA', 1, 'CUSTOM AREA');
  }
  function ZoneShape(name, ordinal, displayName) {
    Enum.call(this, name, ordinal);
    this.al_1 = displayName;
  }
  var ZoneShiftMode_RANDOM_instance;
  var ZoneShiftMode_CENTER_instance;
  var ZoneShiftMode_entriesInitialized;
  function ZoneShiftMode_initEntries() {
    if (ZoneShiftMode_entriesInitialized)
      return Unit_instance;
    ZoneShiftMode_entriesInitialized = true;
    ZoneShiftMode_RANDOM_instance = new ZoneShiftMode('RANDOM', 0, 'RANDOM');
    ZoneShiftMode_CENTER_instance = new ZoneShiftMode('CENTER', 1, 'CENTER');
  }
  function ZoneShiftMode(name, ordinal, displayName) {
    Enum.call(this, name, ordinal);
    this.dl_1 = displayName;
  }
  var PingTargetFilter_PING_ALL_instance;
  var PingTargetFilter_ONLY_HIDERS_instance;
  var PingTargetFilter_entriesInitialized;
  function PingTargetFilter_initEntries() {
    if (PingTargetFilter_entriesInitialized)
      return Unit_instance;
    PingTargetFilter_entriesInitialized = true;
    PingTargetFilter_PING_ALL_instance = new PingTargetFilter('PING_ALL', 0, 'PING ALL');
    PingTargetFilter_ONLY_HIDERS_instance = new PingTargetFilter('ONLY_HIDERS', 1, 'ONLY HIDERS');
  }
  function PingTargetFilter(name, ordinal, displayName) {
    Enum.call(this, name, ordinal);
    this.gl_1 = displayName;
  }
  var TransportMode_ONLINE_MQTT_instance;
  var TransportMode_LOCAL_LAN_instance;
  var TransportMode_SOLO_BOTS_instance;
  var TransportMode_entriesInitialized;
  function TransportMode_initEntries() {
    if (TransportMode_entriesInitialized)
      return Unit_instance;
    TransportMode_entriesInitialized = true;
    TransportMode_ONLINE_MQTT_instance = new TransportMode('ONLINE_MQTT', 0, 'Online Relay (4G/5G/Wi-Fi)');
    TransportMode_LOCAL_LAN_instance = new TransportMode('LOCAL_LAN', 1, 'Local Hotspot / Wi-Fi');
    TransportMode_SOLO_BOTS_instance = new TransportMode('SOLO_BOTS', 2, 'Solo / AI Practice');
  }
  function TransportMode(name, ordinal, displayName) {
    Enum.call(this, name, ordinal);
    this.jl_1 = displayName;
  }
  var MatchPhase_LOBBY_instance;
  var MatchPhase_HIDING_instance;
  var MatchPhase_ACTIVE_instance;
  var MatchPhase_ENDED_instance;
  var MatchPhase_entriesInitialized;
  function MatchPhase_initEntries() {
    if (MatchPhase_entriesInitialized)
      return Unit_instance;
    MatchPhase_entriesInitialized = true;
    MatchPhase_LOBBY_instance = new MatchPhase('LOBBY', 0);
    MatchPhase_HIDING_instance = new MatchPhase('HIDING', 1);
    MatchPhase_ACTIVE_instance = new MatchPhase('ACTIVE', 2);
    MatchPhase_ENDED_instance = new MatchPhase('ENDED', 3);
  }
  function MatchPhase(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function LatLon(lat, lon) {
    lat = lat === VOID ? 0.0 : lat;
    lon = lon === VOID ? 0.0 : lon;
    this.jf_1 = lat;
    this.kf_1 = lon;
  }
  protoOf(LatLon).toString = function () {
    return 'LatLon(lat=' + this.jf_1 + ', lon=' + this.kf_1 + ')';
  };
  protoOf(LatLon).hashCode = function () {
    var result = getNumberHashCode(this.jf_1);
    result = imul(result, 31) + getNumberHashCode(this.kf_1) | 0;
    return result;
  };
  protoOf(LatLon).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof LatLon))
      return false;
    var tmp0_other_with_cast = other instanceof LatLon ? other : THROW_CCE();
    if (!equals(this.jf_1, tmp0_other_with_cast.jf_1))
      return false;
    if (!equals(this.kf_1, tmp0_other_with_cast.kf_1))
      return false;
    return true;
  };
  function PlayerState(id, name, avatarColor, tagPin, isHost, isBot, isSpectator, role, preferredRole, lat, lon, bearing, lastPingLat, lastPingLon, pingCircleLat, pingCircleLon, pingCircleRadiusMeters, lastPingUpdatedAt, lastLocationAt, credits, tagsCount, score, distanceWalkedMeters, closestCallMeters, isAlive, isFrozen, frozenSinceAt, ghostUntil, shieldUntil, shieldRemainingMs, undercoverUntil, scannerUntil, scannerTargetId, revealUntil, sixthSenseUntil, freezeSeekersUntil, freezeAnchorLat, freezeAnchorLon, gutFeelingUntil, trackerUntil, outOfZoneSeconds, carryingFlagTeam, assassinTargetId, tasksCompleted, revealedClueIds, itemCooldowns, autoTagHoldBySeekerId, autoTagHoldStartedAt, eliminatedAt, survivedMs) {
    id = id === VOID ? take(Companion_instance_1.jj().toString(), 8) : id;
    name = name === VOID ? 'Player' : name;
    avatarColor = avatarColor === VOID ? new Long(-16718475, 0) : avatarColor;
    tagPin = tagPin === VOID ? '1234' : tagPin;
    isHost = isHost === VOID ? false : isHost;
    isBot = isBot === VOID ? false : isBot;
    isSpectator = isSpectator === VOID ? false : isSpectator;
    role = role === VOID ? PlayerRole_HIDER_getInstance() : role;
    preferredRole = preferredRole === VOID ? null : preferredRole;
    lat = lat === VOID ? 0.0 : lat;
    lon = lon === VOID ? 0.0 : lon;
    bearing = bearing === VOID ? 0.0 : bearing;
    lastPingLat = lastPingLat === VOID ? 0.0 : lastPingLat;
    lastPingLon = lastPingLon === VOID ? 0.0 : lastPingLon;
    pingCircleLat = pingCircleLat === VOID ? 0.0 : pingCircleLat;
    pingCircleLon = pingCircleLon === VOID ? 0.0 : pingCircleLon;
    pingCircleRadiusMeters = pingCircleRadiusMeters === VOID ? 80.0 : pingCircleRadiusMeters;
    lastPingUpdatedAt = lastPingUpdatedAt === VOID ? new Long(0, 0) : lastPingUpdatedAt;
    lastLocationAt = lastLocationAt === VOID ? new Long(0, 0) : lastLocationAt;
    credits = credits === VOID ? 300 : credits;
    tagsCount = tagsCount === VOID ? 0 : tagsCount;
    score = score === VOID ? 0 : score;
    distanceWalkedMeters = distanceWalkedMeters === VOID ? 0.0 : distanceWalkedMeters;
    closestCallMeters = closestCallMeters === VOID ? 9999.0 : closestCallMeters;
    isAlive = isAlive === VOID ? true : isAlive;
    isFrozen = isFrozen === VOID ? false : isFrozen;
    frozenSinceAt = frozenSinceAt === VOID ? new Long(0, 0) : frozenSinceAt;
    ghostUntil = ghostUntil === VOID ? new Long(0, 0) : ghostUntil;
    shieldUntil = shieldUntil === VOID ? new Long(0, 0) : shieldUntil;
    shieldRemainingMs = shieldRemainingMs === VOID ? new Long(0, 0) : shieldRemainingMs;
    undercoverUntil = undercoverUntil === VOID ? new Long(0, 0) : undercoverUntil;
    scannerUntil = scannerUntil === VOID ? new Long(0, 0) : scannerUntil;
    scannerTargetId = scannerTargetId === VOID ? null : scannerTargetId;
    revealUntil = revealUntil === VOID ? new Long(0, 0) : revealUntil;
    sixthSenseUntil = sixthSenseUntil === VOID ? new Long(0, 0) : sixthSenseUntil;
    freezeSeekersUntil = freezeSeekersUntil === VOID ? new Long(0, 0) : freezeSeekersUntil;
    freezeAnchorLat = freezeAnchorLat === VOID ? 0.0 : freezeAnchorLat;
    freezeAnchorLon = freezeAnchorLon === VOID ? 0.0 : freezeAnchorLon;
    gutFeelingUntil = gutFeelingUntil === VOID ? new Long(0, 0) : gutFeelingUntil;
    trackerUntil = trackerUntil === VOID ? new Long(0, 0) : trackerUntil;
    outOfZoneSeconds = outOfZoneSeconds === VOID ? 0 : outOfZoneSeconds;
    carryingFlagTeam = carryingFlagTeam === VOID ? null : carryingFlagTeam;
    assassinTargetId = assassinTargetId === VOID ? null : assassinTargetId;
    tasksCompleted = tasksCompleted === VOID ? 0 : tasksCompleted;
    revealedClueIds = revealedClueIds === VOID ? emptyList() : revealedClueIds;
    itemCooldowns = itemCooldowns === VOID ? emptyMap() : itemCooldowns;
    autoTagHoldBySeekerId = autoTagHoldBySeekerId === VOID ? null : autoTagHoldBySeekerId;
    autoTagHoldStartedAt = autoTagHoldStartedAt === VOID ? new Long(0, 0) : autoTagHoldStartedAt;
    eliminatedAt = eliminatedAt === VOID ? new Long(0, 0) : eliminatedAt;
    survivedMs = survivedMs === VOID ? new Long(0, 0) : survivedMs;
    this.pc_1 = id;
    this.qc_1 = name;
    this.rc_1 = avatarColor;
    this.sc_1 = tagPin;
    this.tc_1 = isHost;
    this.uc_1 = isBot;
    this.vc_1 = isSpectator;
    this.wc_1 = role;
    this.xc_1 = preferredRole;
    this.yc_1 = lat;
    this.zc_1 = lon;
    this.ad_1 = bearing;
    this.bd_1 = lastPingLat;
    this.cd_1 = lastPingLon;
    this.dd_1 = pingCircleLat;
    this.ed_1 = pingCircleLon;
    this.fd_1 = pingCircleRadiusMeters;
    this.gd_1 = lastPingUpdatedAt;
    this.hd_1 = lastLocationAt;
    this.id_1 = credits;
    this.jd_1 = tagsCount;
    this.kd_1 = score;
    this.ld_1 = distanceWalkedMeters;
    this.md_1 = closestCallMeters;
    this.nd_1 = isAlive;
    this.od_1 = isFrozen;
    this.pd_1 = frozenSinceAt;
    this.qd_1 = ghostUntil;
    this.rd_1 = shieldUntil;
    this.sd_1 = shieldRemainingMs;
    this.td_1 = undercoverUntil;
    this.ud_1 = scannerUntil;
    this.vd_1 = scannerTargetId;
    this.wd_1 = revealUntil;
    this.xd_1 = sixthSenseUntil;
    this.yd_1 = freezeSeekersUntil;
    this.zd_1 = freezeAnchorLat;
    this.ae_1 = freezeAnchorLon;
    this.be_1 = gutFeelingUntil;
    this.ce_1 = trackerUntil;
    this.de_1 = outOfZoneSeconds;
    this.ee_1 = carryingFlagTeam;
    this.fe_1 = assassinTargetId;
    this.ge_1 = tasksCompleted;
    this.he_1 = revealedClueIds;
    this.ie_1 = itemCooldowns;
    this.je_1 = autoTagHoldBySeekerId;
    this.ke_1 = autoTagHoldStartedAt;
    this.le_1 = eliminatedAt;
    this.me_1 = survivedMs;
  }
  protoOf(PlayerState).kl = function (id, name, avatarColor, tagPin, isHost, isBot, isSpectator, role, preferredRole, lat, lon, bearing, lastPingLat, lastPingLon, pingCircleLat, pingCircleLon, pingCircleRadiusMeters, lastPingUpdatedAt, lastLocationAt, credits, tagsCount, score, distanceWalkedMeters, closestCallMeters, isAlive, isFrozen, frozenSinceAt, ghostUntil, shieldUntil, shieldRemainingMs, undercoverUntil, scannerUntil, scannerTargetId, revealUntil, sixthSenseUntil, freezeSeekersUntil, freezeAnchorLat, freezeAnchorLon, gutFeelingUntil, trackerUntil, outOfZoneSeconds, carryingFlagTeam, assassinTargetId, tasksCompleted, revealedClueIds, itemCooldowns, autoTagHoldBySeekerId, autoTagHoldStartedAt, eliminatedAt, survivedMs) {
    return new PlayerState(id, name, avatarColor, tagPin, isHost, isBot, isSpectator, role, preferredRole, lat, lon, bearing, lastPingLat, lastPingLon, pingCircleLat, pingCircleLon, pingCircleRadiusMeters, lastPingUpdatedAt, lastLocationAt, credits, tagsCount, score, distanceWalkedMeters, closestCallMeters, isAlive, isFrozen, frozenSinceAt, ghostUntil, shieldUntil, shieldRemainingMs, undercoverUntil, scannerUntil, scannerTargetId, revealUntil, sixthSenseUntil, freezeSeekersUntil, freezeAnchorLat, freezeAnchorLon, gutFeelingUntil, trackerUntil, outOfZoneSeconds, carryingFlagTeam, assassinTargetId, tasksCompleted, revealedClueIds, itemCooldowns, autoTagHoldBySeekerId, autoTagHoldStartedAt, eliminatedAt, survivedMs);
  };
  protoOf(PlayerState).dh = function (id, name, avatarColor, tagPin, isHost, isBot, isSpectator, role, preferredRole, lat, lon, bearing, lastPingLat, lastPingLon, pingCircleLat, pingCircleLon, pingCircleRadiusMeters, lastPingUpdatedAt, lastLocationAt, credits, tagsCount, score, distanceWalkedMeters, closestCallMeters, isAlive, isFrozen, frozenSinceAt, ghostUntil, shieldUntil, shieldRemainingMs, undercoverUntil, scannerUntil, scannerTargetId, revealUntil, sixthSenseUntil, freezeSeekersUntil, freezeAnchorLat, freezeAnchorLon, gutFeelingUntil, trackerUntil, outOfZoneSeconds, carryingFlagTeam, assassinTargetId, tasksCompleted, revealedClueIds, itemCooldowns, autoTagHoldBySeekerId, autoTagHoldStartedAt, eliminatedAt, survivedMs, $super) {
    id = id === VOID ? this.pc_1 : id;
    name = name === VOID ? this.qc_1 : name;
    avatarColor = avatarColor === VOID ? this.rc_1 : avatarColor;
    tagPin = tagPin === VOID ? this.sc_1 : tagPin;
    isHost = isHost === VOID ? this.tc_1 : isHost;
    isBot = isBot === VOID ? this.uc_1 : isBot;
    isSpectator = isSpectator === VOID ? this.vc_1 : isSpectator;
    role = role === VOID ? this.wc_1 : role;
    preferredRole = preferredRole === VOID ? this.xc_1 : preferredRole;
    lat = lat === VOID ? this.yc_1 : lat;
    lon = lon === VOID ? this.zc_1 : lon;
    bearing = bearing === VOID ? this.ad_1 : bearing;
    lastPingLat = lastPingLat === VOID ? this.bd_1 : lastPingLat;
    lastPingLon = lastPingLon === VOID ? this.cd_1 : lastPingLon;
    pingCircleLat = pingCircleLat === VOID ? this.dd_1 : pingCircleLat;
    pingCircleLon = pingCircleLon === VOID ? this.ed_1 : pingCircleLon;
    pingCircleRadiusMeters = pingCircleRadiusMeters === VOID ? this.fd_1 : pingCircleRadiusMeters;
    lastPingUpdatedAt = lastPingUpdatedAt === VOID ? this.gd_1 : lastPingUpdatedAt;
    lastLocationAt = lastLocationAt === VOID ? this.hd_1 : lastLocationAt;
    credits = credits === VOID ? this.id_1 : credits;
    tagsCount = tagsCount === VOID ? this.jd_1 : tagsCount;
    score = score === VOID ? this.kd_1 : score;
    distanceWalkedMeters = distanceWalkedMeters === VOID ? this.ld_1 : distanceWalkedMeters;
    closestCallMeters = closestCallMeters === VOID ? this.md_1 : closestCallMeters;
    isAlive = isAlive === VOID ? this.nd_1 : isAlive;
    isFrozen = isFrozen === VOID ? this.od_1 : isFrozen;
    frozenSinceAt = frozenSinceAt === VOID ? this.pd_1 : frozenSinceAt;
    ghostUntil = ghostUntil === VOID ? this.qd_1 : ghostUntil;
    shieldUntil = shieldUntil === VOID ? this.rd_1 : shieldUntil;
    shieldRemainingMs = shieldRemainingMs === VOID ? this.sd_1 : shieldRemainingMs;
    undercoverUntil = undercoverUntil === VOID ? this.td_1 : undercoverUntil;
    scannerUntil = scannerUntil === VOID ? this.ud_1 : scannerUntil;
    scannerTargetId = scannerTargetId === VOID ? this.vd_1 : scannerTargetId;
    revealUntil = revealUntil === VOID ? this.wd_1 : revealUntil;
    sixthSenseUntil = sixthSenseUntil === VOID ? this.xd_1 : sixthSenseUntil;
    freezeSeekersUntil = freezeSeekersUntil === VOID ? this.yd_1 : freezeSeekersUntil;
    freezeAnchorLat = freezeAnchorLat === VOID ? this.zd_1 : freezeAnchorLat;
    freezeAnchorLon = freezeAnchorLon === VOID ? this.ae_1 : freezeAnchorLon;
    gutFeelingUntil = gutFeelingUntil === VOID ? this.be_1 : gutFeelingUntil;
    trackerUntil = trackerUntil === VOID ? this.ce_1 : trackerUntil;
    outOfZoneSeconds = outOfZoneSeconds === VOID ? this.de_1 : outOfZoneSeconds;
    carryingFlagTeam = carryingFlagTeam === VOID ? this.ee_1 : carryingFlagTeam;
    assassinTargetId = assassinTargetId === VOID ? this.fe_1 : assassinTargetId;
    tasksCompleted = tasksCompleted === VOID ? this.ge_1 : tasksCompleted;
    revealedClueIds = revealedClueIds === VOID ? this.he_1 : revealedClueIds;
    itemCooldowns = itemCooldowns === VOID ? this.ie_1 : itemCooldowns;
    autoTagHoldBySeekerId = autoTagHoldBySeekerId === VOID ? this.je_1 : autoTagHoldBySeekerId;
    autoTagHoldStartedAt = autoTagHoldStartedAt === VOID ? this.ke_1 : autoTagHoldStartedAt;
    eliminatedAt = eliminatedAt === VOID ? this.le_1 : eliminatedAt;
    survivedMs = survivedMs === VOID ? this.me_1 : survivedMs;
    return $super === VOID ? this.kl(id, name, avatarColor, tagPin, isHost, isBot, isSpectator, role, preferredRole, lat, lon, bearing, lastPingLat, lastPingLon, pingCircleLat, pingCircleLon, pingCircleRadiusMeters, lastPingUpdatedAt, lastLocationAt, credits, tagsCount, score, distanceWalkedMeters, closestCallMeters, isAlive, isFrozen, frozenSinceAt, ghostUntil, shieldUntil, shieldRemainingMs, undercoverUntil, scannerUntil, scannerTargetId, revealUntil, sixthSenseUntil, freezeSeekersUntil, freezeAnchorLat, freezeAnchorLon, gutFeelingUntil, trackerUntil, outOfZoneSeconds, carryingFlagTeam, assassinTargetId, tasksCompleted, revealedClueIds, itemCooldowns, autoTagHoldBySeekerId, autoTagHoldStartedAt, eliminatedAt, survivedMs) : $super.kl.call(this, id, name, avatarColor, tagPin, isHost, isBot, isSpectator, role, preferredRole, lat, lon, bearing, lastPingLat, lastPingLon, pingCircleLat, pingCircleLon, pingCircleRadiusMeters, lastPingUpdatedAt, lastLocationAt, credits, tagsCount, score, distanceWalkedMeters, closestCallMeters, isAlive, isFrozen, frozenSinceAt, ghostUntil, shieldUntil, shieldRemainingMs, undercoverUntil, scannerUntil, scannerTargetId, revealUntil, sixthSenseUntil, freezeSeekersUntil, freezeAnchorLat, freezeAnchorLon, gutFeelingUntil, trackerUntil, outOfZoneSeconds, carryingFlagTeam, assassinTargetId, tasksCompleted, revealedClueIds, itemCooldowns, autoTagHoldBySeekerId, autoTagHoldStartedAt, eliminatedAt, survivedMs);
  };
  protoOf(PlayerState).toString = function () {
    return 'PlayerState(id=' + this.pc_1 + ', name=' + this.qc_1 + ', avatarColor=' + this.rc_1.toString() + ', tagPin=' + this.sc_1 + ', isHost=' + this.tc_1 + ', isBot=' + this.uc_1 + ', isSpectator=' + this.vc_1 + ', role=' + this.wc_1 + ', preferredRole=' + this.xc_1 + ', lat=' + this.yc_1 + ', lon=' + this.zc_1 + ', bearing=' + this.ad_1 + ', lastPingLat=' + this.bd_1 + ', lastPingLon=' + this.cd_1 + ', pingCircleLat=' + this.dd_1 + ', pingCircleLon=' + this.ed_1 + ', pingCircleRadiusMeters=' + this.fd_1 + ', lastPingUpdatedAt=' + this.gd_1.toString() + ', lastLocationAt=' + this.hd_1.toString() + ', credits=' + this.id_1 + ', tagsCount=' + this.jd_1 + ', score=' + this.kd_1 + ', distanceWalkedMeters=' + this.ld_1 + ', closestCallMeters=' + this.md_1 + ', isAlive=' + this.nd_1 + ', isFrozen=' + this.od_1 + ', frozenSinceAt=' + this.pd_1.toString() + ', ghostUntil=' + this.qd_1.toString() + ', shieldUntil=' + this.rd_1.toString() + ', shieldRemainingMs=' + this.sd_1.toString() + ', undercoverUntil=' + this.td_1.toString() + ', scannerUntil=' + this.ud_1.toString() + ', scannerTargetId=' + this.vd_1 + ', revealUntil=' + this.wd_1.toString() + ', sixthSenseUntil=' + this.xd_1.toString() + ', freezeSeekersUntil=' + this.yd_1.toString() + ', freezeAnchorLat=' + this.zd_1 + ', freezeAnchorLon=' + this.ae_1 + ', gutFeelingUntil=' + this.be_1.toString() + ', trackerUntil=' + this.ce_1.toString() + ', outOfZoneSeconds=' + this.de_1 + ', carryingFlagTeam=' + this.ee_1 + ', assassinTargetId=' + this.fe_1 + ', tasksCompleted=' + this.ge_1 + ', revealedClueIds=' + this.he_1 + ', itemCooldowns=' + this.ie_1 + ', autoTagHoldBySeekerId=' + this.je_1 + ', autoTagHoldStartedAt=' + this.ke_1.toString() + ', eliminatedAt=' + this.le_1.toString() + ', survivedMs=' + this.me_1.toString() + ')';
  };
  protoOf(PlayerState).hashCode = function () {
    var result = getStringHashCode(this.pc_1);
    result = imul(result, 31) + getStringHashCode(this.qc_1) | 0;
    result = imul(result, 31) + this.rc_1.hashCode() | 0;
    result = imul(result, 31) + getStringHashCode(this.sc_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.tc_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.uc_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.vc_1) | 0;
    result = imul(result, 31) + this.wc_1.hashCode() | 0;
    result = imul(result, 31) + (this.xc_1 == null ? 0 : this.xc_1.hashCode()) | 0;
    result = imul(result, 31) + getNumberHashCode(this.yc_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.zc_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.ad_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.bd_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.cd_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.dd_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.ed_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.fd_1) | 0;
    result = imul(result, 31) + this.gd_1.hashCode() | 0;
    result = imul(result, 31) + this.hd_1.hashCode() | 0;
    result = imul(result, 31) + this.id_1 | 0;
    result = imul(result, 31) + this.jd_1 | 0;
    result = imul(result, 31) + this.kd_1 | 0;
    result = imul(result, 31) + getNumberHashCode(this.ld_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.md_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.nd_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.od_1) | 0;
    result = imul(result, 31) + this.pd_1.hashCode() | 0;
    result = imul(result, 31) + this.qd_1.hashCode() | 0;
    result = imul(result, 31) + this.rd_1.hashCode() | 0;
    result = imul(result, 31) + this.sd_1.hashCode() | 0;
    result = imul(result, 31) + this.td_1.hashCode() | 0;
    result = imul(result, 31) + this.ud_1.hashCode() | 0;
    result = imul(result, 31) + (this.vd_1 == null ? 0 : getStringHashCode(this.vd_1)) | 0;
    result = imul(result, 31) + this.wd_1.hashCode() | 0;
    result = imul(result, 31) + this.xd_1.hashCode() | 0;
    result = imul(result, 31) + this.yd_1.hashCode() | 0;
    result = imul(result, 31) + getNumberHashCode(this.zd_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.ae_1) | 0;
    result = imul(result, 31) + this.be_1.hashCode() | 0;
    result = imul(result, 31) + this.ce_1.hashCode() | 0;
    result = imul(result, 31) + this.de_1 | 0;
    result = imul(result, 31) + (this.ee_1 == null ? 0 : getStringHashCode(this.ee_1)) | 0;
    result = imul(result, 31) + (this.fe_1 == null ? 0 : getStringHashCode(this.fe_1)) | 0;
    result = imul(result, 31) + this.ge_1 | 0;
    result = imul(result, 31) + hashCode(this.he_1) | 0;
    result = imul(result, 31) + hashCode(this.ie_1) | 0;
    result = imul(result, 31) + (this.je_1 == null ? 0 : getStringHashCode(this.je_1)) | 0;
    result = imul(result, 31) + this.ke_1.hashCode() | 0;
    result = imul(result, 31) + this.le_1.hashCode() | 0;
    result = imul(result, 31) + this.me_1.hashCode() | 0;
    return result;
  };
  protoOf(PlayerState).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof PlayerState))
      return false;
    var tmp0_other_with_cast = other instanceof PlayerState ? other : THROW_CCE();
    if (!(this.pc_1 === tmp0_other_with_cast.pc_1))
      return false;
    if (!(this.qc_1 === tmp0_other_with_cast.qc_1))
      return false;
    if (!this.rc_1.equals(tmp0_other_with_cast.rc_1))
      return false;
    if (!(this.sc_1 === tmp0_other_with_cast.sc_1))
      return false;
    if (!(this.tc_1 === tmp0_other_with_cast.tc_1))
      return false;
    if (!(this.uc_1 === tmp0_other_with_cast.uc_1))
      return false;
    if (!(this.vc_1 === tmp0_other_with_cast.vc_1))
      return false;
    if (!this.wc_1.equals(tmp0_other_with_cast.wc_1))
      return false;
    if (!equals(this.xc_1, tmp0_other_with_cast.xc_1))
      return false;
    if (!equals(this.yc_1, tmp0_other_with_cast.yc_1))
      return false;
    if (!equals(this.zc_1, tmp0_other_with_cast.zc_1))
      return false;
    if (!equals(this.ad_1, tmp0_other_with_cast.ad_1))
      return false;
    if (!equals(this.bd_1, tmp0_other_with_cast.bd_1))
      return false;
    if (!equals(this.cd_1, tmp0_other_with_cast.cd_1))
      return false;
    if (!equals(this.dd_1, tmp0_other_with_cast.dd_1))
      return false;
    if (!equals(this.ed_1, tmp0_other_with_cast.ed_1))
      return false;
    if (!equals(this.fd_1, tmp0_other_with_cast.fd_1))
      return false;
    if (!this.gd_1.equals(tmp0_other_with_cast.gd_1))
      return false;
    if (!this.hd_1.equals(tmp0_other_with_cast.hd_1))
      return false;
    if (!(this.id_1 === tmp0_other_with_cast.id_1))
      return false;
    if (!(this.jd_1 === tmp0_other_with_cast.jd_1))
      return false;
    if (!(this.kd_1 === tmp0_other_with_cast.kd_1))
      return false;
    if (!equals(this.ld_1, tmp0_other_with_cast.ld_1))
      return false;
    if (!equals(this.md_1, tmp0_other_with_cast.md_1))
      return false;
    if (!(this.nd_1 === tmp0_other_with_cast.nd_1))
      return false;
    if (!(this.od_1 === tmp0_other_with_cast.od_1))
      return false;
    if (!this.pd_1.equals(tmp0_other_with_cast.pd_1))
      return false;
    if (!this.qd_1.equals(tmp0_other_with_cast.qd_1))
      return false;
    if (!this.rd_1.equals(tmp0_other_with_cast.rd_1))
      return false;
    if (!this.sd_1.equals(tmp0_other_with_cast.sd_1))
      return false;
    if (!this.td_1.equals(tmp0_other_with_cast.td_1))
      return false;
    if (!this.ud_1.equals(tmp0_other_with_cast.ud_1))
      return false;
    if (!(this.vd_1 == tmp0_other_with_cast.vd_1))
      return false;
    if (!this.wd_1.equals(tmp0_other_with_cast.wd_1))
      return false;
    if (!this.xd_1.equals(tmp0_other_with_cast.xd_1))
      return false;
    if (!this.yd_1.equals(tmp0_other_with_cast.yd_1))
      return false;
    if (!equals(this.zd_1, tmp0_other_with_cast.zd_1))
      return false;
    if (!equals(this.ae_1, tmp0_other_with_cast.ae_1))
      return false;
    if (!this.be_1.equals(tmp0_other_with_cast.be_1))
      return false;
    if (!this.ce_1.equals(tmp0_other_with_cast.ce_1))
      return false;
    if (!(this.de_1 === tmp0_other_with_cast.de_1))
      return false;
    if (!(this.ee_1 == tmp0_other_with_cast.ee_1))
      return false;
    if (!(this.fe_1 == tmp0_other_with_cast.fe_1))
      return false;
    if (!(this.ge_1 === tmp0_other_with_cast.ge_1))
      return false;
    if (!equals(this.he_1, tmp0_other_with_cast.he_1))
      return false;
    if (!equals(this.ie_1, tmp0_other_with_cast.ie_1))
      return false;
    if (!(this.je_1 == tmp0_other_with_cast.je_1))
      return false;
    if (!this.ke_1.equals(tmp0_other_with_cast.ke_1))
      return false;
    if (!this.le_1.equals(tmp0_other_with_cast.le_1))
      return false;
    if (!this.me_1.equals(tmp0_other_with_cast.me_1))
      return false;
    return true;
  };
  function DeployedObject(id, type, ownerId, ownerName, lat, lon, radiusMeters, createdAt, expiresAt, triggered) {
    id = id === VOID ? take(Companion_instance_1.jj().toString(), 8) : id;
    triggered = triggered === VOID ? false : triggered;
    this.ne_1 = id;
    this.oe_1 = type;
    this.pe_1 = ownerId;
    this.qe_1 = ownerName;
    this.re_1 = lat;
    this.se_1 = lon;
    this.te_1 = radiusMeters;
    this.ue_1 = createdAt;
    this.ve_1 = expiresAt;
    this.we_1 = triggered;
  }
  protoOf(DeployedObject).ll = function (id, type, ownerId, ownerName, lat, lon, radiusMeters, createdAt, expiresAt, triggered) {
    return new DeployedObject(id, type, ownerId, ownerName, lat, lon, radiusMeters, createdAt, expiresAt, triggered);
  };
  protoOf(DeployedObject).jk = function (id, type, ownerId, ownerName, lat, lon, radiusMeters, createdAt, expiresAt, triggered, $super) {
    id = id === VOID ? this.ne_1 : id;
    type = type === VOID ? this.oe_1 : type;
    ownerId = ownerId === VOID ? this.pe_1 : ownerId;
    ownerName = ownerName === VOID ? this.qe_1 : ownerName;
    lat = lat === VOID ? this.re_1 : lat;
    lon = lon === VOID ? this.se_1 : lon;
    radiusMeters = radiusMeters === VOID ? this.te_1 : radiusMeters;
    createdAt = createdAt === VOID ? this.ue_1 : createdAt;
    expiresAt = expiresAt === VOID ? this.ve_1 : expiresAt;
    triggered = triggered === VOID ? this.we_1 : triggered;
    return $super === VOID ? this.ll(id, type, ownerId, ownerName, lat, lon, radiusMeters, createdAt, expiresAt, triggered) : $super.ll.call(this, id, type, ownerId, ownerName, lat, lon, radiusMeters, createdAt, expiresAt, triggered);
  };
  protoOf(DeployedObject).toString = function () {
    return 'DeployedObject(id=' + this.ne_1 + ', type=' + this.oe_1 + ', ownerId=' + this.pe_1 + ', ownerName=' + this.qe_1 + ', lat=' + this.re_1 + ', lon=' + this.se_1 + ', radiusMeters=' + this.te_1 + ', createdAt=' + this.ue_1.toString() + ', expiresAt=' + this.ve_1.toString() + ', triggered=' + this.we_1 + ')';
  };
  protoOf(DeployedObject).hashCode = function () {
    var result = getStringHashCode(this.ne_1);
    result = imul(result, 31) + this.oe_1.hashCode() | 0;
    result = imul(result, 31) + getStringHashCode(this.pe_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.qe_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.re_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.se_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.te_1) | 0;
    result = imul(result, 31) + this.ue_1.hashCode() | 0;
    result = imul(result, 31) + this.ve_1.hashCode() | 0;
    result = imul(result, 31) + getBooleanHashCode(this.we_1) | 0;
    return result;
  };
  protoOf(DeployedObject).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof DeployedObject))
      return false;
    var tmp0_other_with_cast = other instanceof DeployedObject ? other : THROW_CCE();
    if (!(this.ne_1 === tmp0_other_with_cast.ne_1))
      return false;
    if (!this.oe_1.equals(tmp0_other_with_cast.oe_1))
      return false;
    if (!(this.pe_1 === tmp0_other_with_cast.pe_1))
      return false;
    if (!(this.qe_1 === tmp0_other_with_cast.qe_1))
      return false;
    if (!equals(this.re_1, tmp0_other_with_cast.re_1))
      return false;
    if (!equals(this.se_1, tmp0_other_with_cast.se_1))
      return false;
    if (!equals(this.te_1, tmp0_other_with_cast.te_1))
      return false;
    if (!this.ue_1.equals(tmp0_other_with_cast.ue_1))
      return false;
    if (!this.ve_1.equals(tmp0_other_with_cast.ve_1))
      return false;
    if (!(this.we_1 === tmp0_other_with_cast.we_1))
      return false;
    return true;
  };
  function AirdropCrate(id, lat, lon, bonusCredits, bonusItem, spawnedAt) {
    id = id === VOID ? take(Companion_instance_1.jj().toString(), 8) : id;
    bonusCredits = bonusCredits === VOID ? 100 : bonusCredits;
    bonusItem = bonusItem === VOID ? null : bonusItem;
    this.dk_1 = id;
    this.ek_1 = lat;
    this.fk_1 = lon;
    this.gk_1 = bonusCredits;
    this.hk_1 = bonusItem;
    this.ik_1 = spawnedAt;
  }
  protoOf(AirdropCrate).toString = function () {
    return 'AirdropCrate(id=' + this.dk_1 + ', lat=' + this.ek_1 + ', lon=' + this.fk_1 + ', bonusCredits=' + this.gk_1 + ', bonusItem=' + this.hk_1 + ', spawnedAt=' + this.ik_1.toString() + ')';
  };
  protoOf(AirdropCrate).hashCode = function () {
    var result = getStringHashCode(this.dk_1);
    result = imul(result, 31) + getNumberHashCode(this.ek_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.fk_1) | 0;
    result = imul(result, 31) + this.gk_1 | 0;
    result = imul(result, 31) + (this.hk_1 == null ? 0 : this.hk_1.hashCode()) | 0;
    result = imul(result, 31) + this.ik_1.hashCode() | 0;
    return result;
  };
  protoOf(AirdropCrate).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof AirdropCrate))
      return false;
    var tmp0_other_with_cast = other instanceof AirdropCrate ? other : THROW_CCE();
    if (!(this.dk_1 === tmp0_other_with_cast.dk_1))
      return false;
    if (!equals(this.ek_1, tmp0_other_with_cast.ek_1))
      return false;
    if (!equals(this.fk_1, tmp0_other_with_cast.fk_1))
      return false;
    if (!(this.gk_1 === tmp0_other_with_cast.gk_1))
      return false;
    if (!equals(this.hk_1, tmp0_other_with_cast.hk_1))
      return false;
    if (!this.ik_1.equals(tmp0_other_with_cast.ik_1))
      return false;
    return true;
  };
  function MeteorHazard(id, lat, lon, radiusMeters, spawnedAt, impactAt, clearedAt, impacted) {
    id = id === VOID ? take(Companion_instance_1.jj().toString(), 8) : id;
    impacted = impacted === VOID ? false : impacted;
    this.bf_1 = id;
    this.cf_1 = lat;
    this.df_1 = lon;
    this.ef_1 = radiusMeters;
    this.ff_1 = spawnedAt;
    this.gf_1 = impactAt;
    this.hf_1 = clearedAt;
    this.if_1 = impacted;
  }
  protoOf(MeteorHazard).ml = function (id, lat, lon, radiusMeters, spawnedAt, impactAt, clearedAt, impacted) {
    return new MeteorHazard(id, lat, lon, radiusMeters, spawnedAt, impactAt, clearedAt, impacted);
  };
  protoOf(MeteorHazard).qi = function (id, lat, lon, radiusMeters, spawnedAt, impactAt, clearedAt, impacted, $super) {
    id = id === VOID ? this.bf_1 : id;
    lat = lat === VOID ? this.cf_1 : lat;
    lon = lon === VOID ? this.df_1 : lon;
    radiusMeters = radiusMeters === VOID ? this.ef_1 : radiusMeters;
    spawnedAt = spawnedAt === VOID ? this.ff_1 : spawnedAt;
    impactAt = impactAt === VOID ? this.gf_1 : impactAt;
    clearedAt = clearedAt === VOID ? this.hf_1 : clearedAt;
    impacted = impacted === VOID ? this.if_1 : impacted;
    return $super === VOID ? this.ml(id, lat, lon, radiusMeters, spawnedAt, impactAt, clearedAt, impacted) : $super.ml.call(this, id, lat, lon, radiusMeters, spawnedAt, impactAt, clearedAt, impacted);
  };
  protoOf(MeteorHazard).toString = function () {
    return 'MeteorHazard(id=' + this.bf_1 + ', lat=' + this.cf_1 + ', lon=' + this.df_1 + ', radiusMeters=' + this.ef_1 + ', spawnedAt=' + this.ff_1.toString() + ', impactAt=' + this.gf_1.toString() + ', clearedAt=' + this.hf_1.toString() + ', impacted=' + this.if_1 + ')';
  };
  protoOf(MeteorHazard).hashCode = function () {
    var result = getStringHashCode(this.bf_1);
    result = imul(result, 31) + getNumberHashCode(this.cf_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.df_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.ef_1) | 0;
    result = imul(result, 31) + this.ff_1.hashCode() | 0;
    result = imul(result, 31) + this.gf_1.hashCode() | 0;
    result = imul(result, 31) + this.hf_1.hashCode() | 0;
    result = imul(result, 31) + getBooleanHashCode(this.if_1) | 0;
    return result;
  };
  protoOf(MeteorHazard).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof MeteorHazard))
      return false;
    var tmp0_other_with_cast = other instanceof MeteorHazard ? other : THROW_CCE();
    if (!(this.bf_1 === tmp0_other_with_cast.bf_1))
      return false;
    if (!equals(this.cf_1, tmp0_other_with_cast.cf_1))
      return false;
    if (!equals(this.df_1, tmp0_other_with_cast.df_1))
      return false;
    if (!equals(this.ef_1, tmp0_other_with_cast.ef_1))
      return false;
    if (!this.ff_1.equals(tmp0_other_with_cast.ff_1))
      return false;
    if (!this.gf_1.equals(tmp0_other_with_cast.gf_1))
      return false;
    if (!this.hf_1.equals(tmp0_other_with_cast.hf_1))
      return false;
    if (!(this.if_1 === tmp0_other_with_cast.if_1))
      return false;
    return true;
  };
  function GpsTaskNode(id, title, lat, lon, completedByIds) {
    id = id === VOID ? take(Companion_instance_1.jj().toString(), 6) : id;
    completedByIds = completedByIds === VOID ? emptyList() : completedByIds;
    this.xf_1 = id;
    this.yf_1 = title;
    this.zf_1 = lat;
    this.ag_1 = lon;
    this.bg_1 = completedByIds;
  }
  protoOf(GpsTaskNode).nl = function (id, title, lat, lon, completedByIds) {
    return new GpsTaskNode(id, title, lat, lon, completedByIds);
  };
  protoOf(GpsTaskNode).ki = function (id, title, lat, lon, completedByIds, $super) {
    id = id === VOID ? this.xf_1 : id;
    title = title === VOID ? this.yf_1 : title;
    lat = lat === VOID ? this.zf_1 : lat;
    lon = lon === VOID ? this.ag_1 : lon;
    completedByIds = completedByIds === VOID ? this.bg_1 : completedByIds;
    return $super === VOID ? this.nl(id, title, lat, lon, completedByIds) : $super.nl.call(this, id, title, lat, lon, completedByIds);
  };
  protoOf(GpsTaskNode).toString = function () {
    return 'GpsTaskNode(id=' + this.xf_1 + ', title=' + this.yf_1 + ', lat=' + this.zf_1 + ', lon=' + this.ag_1 + ', completedByIds=' + this.bg_1 + ')';
  };
  protoOf(GpsTaskNode).hashCode = function () {
    var result = getStringHashCode(this.xf_1);
    result = imul(result, 31) + getStringHashCode(this.yf_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.zf_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.ag_1) | 0;
    result = imul(result, 31) + hashCode(this.bg_1) | 0;
    return result;
  };
  protoOf(GpsTaskNode).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof GpsTaskNode))
      return false;
    var tmp0_other_with_cast = other instanceof GpsTaskNode ? other : THROW_CCE();
    if (!(this.xf_1 === tmp0_other_with_cast.xf_1))
      return false;
    if (!(this.yf_1 === tmp0_other_with_cast.yf_1))
      return false;
    if (!equals(this.zf_1, tmp0_other_with_cast.zf_1))
      return false;
    if (!equals(this.ag_1, tmp0_other_with_cast.ag_1))
      return false;
    if (!equals(this.bg_1, tmp0_other_with_cast.bg_1))
      return false;
    return true;
  };
  function FlagState(team, baseLat, baseLon, currentLat, currentLon, carrierId) {
    carrierId = carrierId === VOID ? null : carrierId;
    this.mf_1 = team;
    this.nf_1 = baseLat;
    this.of_1 = baseLon;
    this.pf_1 = currentLat;
    this.qf_1 = currentLon;
    this.rf_1 = carrierId;
  }
  protoOf(FlagState).ol = function (team, baseLat, baseLon, currentLat, currentLon, carrierId) {
    return new FlagState(team, baseLat, baseLon, currentLat, currentLon, carrierId);
  };
  protoOf(FlagState).ji = function (team, baseLat, baseLon, currentLat, currentLon, carrierId, $super) {
    team = team === VOID ? this.mf_1 : team;
    baseLat = baseLat === VOID ? this.nf_1 : baseLat;
    baseLon = baseLon === VOID ? this.of_1 : baseLon;
    currentLat = currentLat === VOID ? this.pf_1 : currentLat;
    currentLon = currentLon === VOID ? this.qf_1 : currentLon;
    carrierId = carrierId === VOID ? this.rf_1 : carrierId;
    return $super === VOID ? this.ol(team, baseLat, baseLon, currentLat, currentLon, carrierId) : $super.ol.call(this, team, baseLat, baseLon, currentLat, currentLon, carrierId);
  };
  protoOf(FlagState).toString = function () {
    return 'FlagState(team=' + this.mf_1 + ', baseLat=' + this.nf_1 + ', baseLon=' + this.of_1 + ', currentLat=' + this.pf_1 + ', currentLon=' + this.qf_1 + ', carrierId=' + this.rf_1 + ')';
  };
  protoOf(FlagState).hashCode = function () {
    var result = getStringHashCode(this.mf_1);
    result = imul(result, 31) + getNumberHashCode(this.nf_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.of_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.pf_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.qf_1) | 0;
    result = imul(result, 31) + (this.rf_1 == null ? 0 : getStringHashCode(this.rf_1)) | 0;
    return result;
  };
  protoOf(FlagState).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof FlagState))
      return false;
    var tmp0_other_with_cast = other instanceof FlagState ? other : THROW_CCE();
    if (!(this.mf_1 === tmp0_other_with_cast.mf_1))
      return false;
    if (!equals(this.nf_1, tmp0_other_with_cast.nf_1))
      return false;
    if (!equals(this.of_1, tmp0_other_with_cast.of_1))
      return false;
    if (!equals(this.pf_1, tmp0_other_with_cast.pf_1))
      return false;
    if (!equals(this.qf_1, tmp0_other_with_cast.qf_1))
      return false;
    if (!(this.rf_1 == tmp0_other_with_cast.rf_1))
      return false;
    return true;
  };
  function CureZoneState(lat, lon, radiusMeters, progressPercent, active) {
    lat = lat === VOID ? 0.0 : lat;
    lon = lon === VOID ? 0.0 : lon;
    radiusMeters = radiusMeters === VOID ? 35.0 : radiusMeters;
    progressPercent = progressPercent === VOID ? 0 : progressPercent;
    active = active === VOID ? false : active;
    this.sf_1 = lat;
    this.tf_1 = lon;
    this.uf_1 = radiusMeters;
    this.vf_1 = progressPercent;
    this.wf_1 = active;
  }
  protoOf(CureZoneState).pl = function (lat, lon, radiusMeters, progressPercent, active) {
    return new CureZoneState(lat, lon, radiusMeters, progressPercent, active);
  };
  protoOf(CureZoneState).pi = function (lat, lon, radiusMeters, progressPercent, active, $super) {
    lat = lat === VOID ? this.sf_1 : lat;
    lon = lon === VOID ? this.tf_1 : lon;
    radiusMeters = radiusMeters === VOID ? this.uf_1 : radiusMeters;
    progressPercent = progressPercent === VOID ? this.vf_1 : progressPercent;
    active = active === VOID ? this.wf_1 : active;
    return $super === VOID ? this.pl(lat, lon, radiusMeters, progressPercent, active) : $super.pl.call(this, lat, lon, radiusMeters, progressPercent, active);
  };
  protoOf(CureZoneState).toString = function () {
    return 'CureZoneState(lat=' + this.sf_1 + ', lon=' + this.tf_1 + ', radiusMeters=' + this.uf_1 + ', progressPercent=' + this.vf_1 + ', active=' + this.wf_1 + ')';
  };
  protoOf(CureZoneState).hashCode = function () {
    var result = getNumberHashCode(this.sf_1);
    result = imul(result, 31) + getNumberHashCode(this.tf_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.uf_1) | 0;
    result = imul(result, 31) + this.vf_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.wf_1) | 0;
    return result;
  };
  protoOf(CureZoneState).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof CureZoneState))
      return false;
    var tmp0_other_with_cast = other instanceof CureZoneState ? other : THROW_CCE();
    if (!equals(this.sf_1, tmp0_other_with_cast.sf_1))
      return false;
    if (!equals(this.tf_1, tmp0_other_with_cast.tf_1))
      return false;
    if (!equals(this.uf_1, tmp0_other_with_cast.uf_1))
      return false;
    if (!(this.vf_1 === tmp0_other_with_cast.vf_1))
      return false;
    if (!(this.wf_1 === tmp0_other_with_cast.wf_1))
      return false;
    return true;
  };
  function DisputeRequest(id, seekerId, seekerName, hiderId, hiderName, createdAt, expiresAt) {
    id = id === VOID ? take(Companion_instance_1.jj().toString(), 8) : id;
    this.ug_1 = id;
    this.vg_1 = seekerId;
    this.wg_1 = seekerName;
    this.xg_1 = hiderId;
    this.yg_1 = hiderName;
    this.zg_1 = createdAt;
    this.ah_1 = expiresAt;
  }
  protoOf(DisputeRequest).toString = function () {
    return 'DisputeRequest(id=' + this.ug_1 + ', seekerId=' + this.vg_1 + ', seekerName=' + this.wg_1 + ', hiderId=' + this.xg_1 + ', hiderName=' + this.yg_1 + ', createdAt=' + this.zg_1.toString() + ', expiresAt=' + this.ah_1.toString() + ')';
  };
  protoOf(DisputeRequest).hashCode = function () {
    var result = getStringHashCode(this.ug_1);
    result = imul(result, 31) + getStringHashCode(this.vg_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.wg_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.xg_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.yg_1) | 0;
    result = imul(result, 31) + this.zg_1.hashCode() | 0;
    result = imul(result, 31) + this.ah_1.hashCode() | 0;
    return result;
  };
  protoOf(DisputeRequest).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof DisputeRequest))
      return false;
    var tmp0_other_with_cast = other instanceof DisputeRequest ? other : THROW_CCE();
    if (!(this.ug_1 === tmp0_other_with_cast.ug_1))
      return false;
    if (!(this.vg_1 === tmp0_other_with_cast.vg_1))
      return false;
    if (!(this.wg_1 === tmp0_other_with_cast.wg_1))
      return false;
    if (!(this.xg_1 === tmp0_other_with_cast.xg_1))
      return false;
    if (!(this.yg_1 === tmp0_other_with_cast.yg_1))
      return false;
    if (!this.zg_1.equals(tmp0_other_with_cast.zg_1))
      return false;
    if (!this.ah_1.equals(tmp0_other_with_cast.ah_1))
      return false;
    return true;
  };
  function AlertBanner(id, title, message, isUrgent, timestamp) {
    id = id === VOID ? take(Companion_instance_1.jj().toString(), 8) : id;
    isUrgent = isUrgent === VOID ? false : isUrgent;
    timestamp = timestamp === VOID ? nowMs() : timestamp;
    this.kk_1 = id;
    this.lk_1 = title;
    this.mk_1 = message;
    this.nk_1 = isUrgent;
    this.ok_1 = timestamp;
  }
  protoOf(AlertBanner).toString = function () {
    return 'AlertBanner(id=' + this.kk_1 + ', title=' + this.lk_1 + ', message=' + this.mk_1 + ', isUrgent=' + this.nk_1 + ', timestamp=' + this.ok_1.toString() + ')';
  };
  protoOf(AlertBanner).hashCode = function () {
    var result = getStringHashCode(this.kk_1);
    result = imul(result, 31) + getStringHashCode(this.lk_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.mk_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.nk_1) | 0;
    result = imul(result, 31) + this.ok_1.hashCode() | 0;
    return result;
  };
  protoOf(AlertBanner).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof AlertBanner))
      return false;
    var tmp0_other_with_cast = other instanceof AlertBanner ? other : THROW_CCE();
    if (!(this.kk_1 === tmp0_other_with_cast.kk_1))
      return false;
    if (!(this.lk_1 === tmp0_other_with_cast.lk_1))
      return false;
    if (!(this.mk_1 === tmp0_other_with_cast.mk_1))
      return false;
    if (!(this.nk_1 === tmp0_other_with_cast.nk_1))
      return false;
    if (!this.ok_1.equals(tmp0_other_with_cast.ok_1))
      return false;
    return true;
  };
  function ChatMessage(id, senderId, senderName, text, teamOnly, recipientId, attachmentUri, senderRole, timestamp) {
    id = id === VOID ? take(Companion_instance_1.jj().toString(), 8) : id;
    teamOnly = teamOnly === VOID ? false : teamOnly;
    recipientId = recipientId === VOID ? null : recipientId;
    attachmentUri = attachmentUri === VOID ? null : attachmentUri;
    senderRole = senderRole === VOID ? PlayerRole_HIDER_getInstance() : senderRole;
    timestamp = timestamp === VOID ? nowMs() : timestamp;
    this.ql_1 = id;
    this.rl_1 = senderId;
    this.sl_1 = senderName;
    this.tl_1 = text;
    this.ul_1 = teamOnly;
    this.vl_1 = recipientId;
    this.wl_1 = attachmentUri;
    this.xl_1 = senderRole;
    this.yl_1 = timestamp;
  }
  protoOf(ChatMessage).toString = function () {
    return 'ChatMessage(id=' + this.ql_1 + ', senderId=' + this.rl_1 + ', senderName=' + this.sl_1 + ', text=' + this.tl_1 + ', teamOnly=' + this.ul_1 + ', recipientId=' + this.vl_1 + ', attachmentUri=' + this.wl_1 + ', senderRole=' + this.xl_1 + ', timestamp=' + this.yl_1.toString() + ')';
  };
  protoOf(ChatMessage).hashCode = function () {
    var result = getStringHashCode(this.ql_1);
    result = imul(result, 31) + getStringHashCode(this.rl_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.sl_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.tl_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.ul_1) | 0;
    result = imul(result, 31) + (this.vl_1 == null ? 0 : getStringHashCode(this.vl_1)) | 0;
    result = imul(result, 31) + (this.wl_1 == null ? 0 : getStringHashCode(this.wl_1)) | 0;
    result = imul(result, 31) + this.xl_1.hashCode() | 0;
    result = imul(result, 31) + this.yl_1.hashCode() | 0;
    return result;
  };
  protoOf(ChatMessage).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ChatMessage))
      return false;
    var tmp0_other_with_cast = other instanceof ChatMessage ? other : THROW_CCE();
    if (!(this.ql_1 === tmp0_other_with_cast.ql_1))
      return false;
    if (!(this.rl_1 === tmp0_other_with_cast.rl_1))
      return false;
    if (!(this.sl_1 === tmp0_other_with_cast.sl_1))
      return false;
    if (!(this.tl_1 === tmp0_other_with_cast.tl_1))
      return false;
    if (!(this.ul_1 === tmp0_other_with_cast.ul_1))
      return false;
    if (!(this.vl_1 == tmp0_other_with_cast.vl_1))
      return false;
    if (!(this.wl_1 == tmp0_other_with_cast.wl_1))
      return false;
    if (!this.xl_1.equals(tmp0_other_with_cast.xl_1))
      return false;
    if (!this.yl_1.equals(tmp0_other_with_cast.yl_1))
      return false;
    return true;
  };
  function QuickPingMarker(id, senderId, senderName, label, lat, lon, teamOnly, expiresAt) {
    id = id === VOID ? take(Companion_instance_1.jj().toString(), 8) : id;
    this.uj_1 = id;
    this.vj_1 = senderId;
    this.wj_1 = senderName;
    this.xj_1 = label;
    this.yj_1 = lat;
    this.zj_1 = lon;
    this.ak_1 = teamOnly;
    this.bk_1 = expiresAt;
  }
  protoOf(QuickPingMarker).toString = function () {
    return 'QuickPingMarker(id=' + this.uj_1 + ', senderId=' + this.vj_1 + ', senderName=' + this.wj_1 + ', label=' + this.xj_1 + ', lat=' + this.yj_1 + ', lon=' + this.zj_1 + ', teamOnly=' + this.ak_1 + ', expiresAt=' + this.bk_1.toString() + ')';
  };
  protoOf(QuickPingMarker).hashCode = function () {
    var result = getStringHashCode(this.uj_1);
    result = imul(result, 31) + getStringHashCode(this.vj_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.wj_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.xj_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.yj_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.zj_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.ak_1) | 0;
    result = imul(result, 31) + this.bk_1.hashCode() | 0;
    return result;
  };
  protoOf(QuickPingMarker).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof QuickPingMarker))
      return false;
    var tmp0_other_with_cast = other instanceof QuickPingMarker ? other : THROW_CCE();
    if (!(this.uj_1 === tmp0_other_with_cast.uj_1))
      return false;
    if (!(this.vj_1 === tmp0_other_with_cast.vj_1))
      return false;
    if (!(this.wj_1 === tmp0_other_with_cast.wj_1))
      return false;
    if (!(this.xj_1 === tmp0_other_with_cast.xj_1))
      return false;
    if (!equals(this.yj_1, tmp0_other_with_cast.yj_1))
      return false;
    if (!equals(this.zj_1, tmp0_other_with_cast.zj_1))
      return false;
    if (!(this.ak_1 === tmp0_other_with_cast.ak_1))
      return false;
    if (!this.bk_1.equals(tmp0_other_with_cast.bk_1))
      return false;
    return true;
  };
  function MatchConfig(zoneCode, presetName, mode, transportMode, centerLat, centerLon, zoneShape, customAreaPoints, initialRadiusMeters, finalRadiusMeters, shrinkStages, customShrinkRadiiMeters, timeInLastZoneSeconds, transitionDurationSeconds, zoneMoveDurationSeconds, zoneShiftMode, matchDurationMinutes, noTimeLimit, hidingDurationSeconds, secretRoles, seekerCount, teamsLocked, taggingMethod, autoTagEnabled, autoTagSeconds, autoTagDisputeConfirm, tagRadiusMeters, pingsEnabled, pingIntervalSeconds, dynamicEndgamePings, immediateFirstPing, pingWithNames, taggerNamesVisible, showNameAboveAll, vaguePingsEnabled, vaguePingRadiusMeters, pingTargetFilter, removePingsAfterSeconds, outOfZoneGraceSeconds, outOfZonePingEnabled, itemsEconomyEnabled, hiderShopEnabled, creditsMode, creditsPerMinute, creditsPerTag, startingCredits, hiderCooldownSeconds, seekerCooldownSeconds, airdropsEnabled, enabledItems, itemOverrides, zombieCureEnabled, ctfTargetCaptures, ctfPickupRangeMeters, ctfNoGuardZoneMeters, ctfCarrierVisible, ctfDroppedReturnSeconds, bombFuseSeconds, meteorIntervalSeconds, meteorRadiusMeters, murderTasksRequired, allowVirtualJoystick) {
    zoneCode = zoneCode === VOID ? '' : zoneCode;
    presetName = presetName === VOID ? 'Custom' : presetName;
    mode = mode === VOID ? GameMode_HIDE_AND_SEEK_getInstance() : mode;
    transportMode = transportMode === VOID ? TransportMode_SOLO_BOTS_getInstance() : transportMode;
    centerLat = centerLat === VOID ? 40.7829 : centerLat;
    centerLon = centerLon === VOID ? -73.9654 : centerLon;
    zoneShape = zoneShape === VOID ? ZoneShape_CIRCLE_getInstance() : zoneShape;
    customAreaPoints = customAreaPoints === VOID ? emptyList() : customAreaPoints;
    initialRadiusMeters = initialRadiusMeters === VOID ? 1000.0 : initialRadiusMeters;
    finalRadiusMeters = finalRadiusMeters === VOID ? 100.0 : finalRadiusMeters;
    shrinkStages = shrinkStages === VOID ? 5 : shrinkStages;
    customShrinkRadiiMeters = customShrinkRadiiMeters === VOID ? emptyList() : customShrinkRadiiMeters;
    timeInLastZoneSeconds = timeInLastZoneSeconds === VOID ? 300 : timeInLastZoneSeconds;
    transitionDurationSeconds = transitionDurationSeconds === VOID ? 20 : transitionDurationSeconds;
    zoneMoveDurationSeconds = zoneMoveDurationSeconds === VOID ? 0 : zoneMoveDurationSeconds;
    zoneShiftMode = zoneShiftMode === VOID ? ZoneShiftMode_RANDOM_getInstance() : zoneShiftMode;
    matchDurationMinutes = matchDurationMinutes === VOID ? 20 : matchDurationMinutes;
    noTimeLimit = noTimeLimit === VOID ? false : noTimeLimit;
    hidingDurationSeconds = hidingDurationSeconds === VOID ? 30 : hidingDurationSeconds;
    secretRoles = secretRoles === VOID ? false : secretRoles;
    seekerCount = seekerCount === VOID ? 1 : seekerCount;
    teamsLocked = teamsLocked === VOID ? false : teamsLocked;
    taggingMethod = taggingMethod === VOID ? TaggingMethod_DISTANCE_getInstance() : taggingMethod;
    autoTagEnabled = autoTagEnabled === VOID ? true : autoTagEnabled;
    autoTagSeconds = autoTagSeconds === VOID ? 0 : autoTagSeconds;
    autoTagDisputeConfirm = autoTagDisputeConfirm === VOID ? false : autoTagDisputeConfirm;
    tagRadiusMeters = tagRadiusMeters === VOID ? 20.1 : tagRadiusMeters;
    pingsEnabled = pingsEnabled === VOID ? true : pingsEnabled;
    pingIntervalSeconds = pingIntervalSeconds === VOID ? 120 : pingIntervalSeconds;
    dynamicEndgamePings = dynamicEndgamePings === VOID ? false : dynamicEndgamePings;
    immediateFirstPing = immediateFirstPing === VOID ? false : immediateFirstPing;
    pingWithNames = pingWithNames === VOID ? false : pingWithNames;
    taggerNamesVisible = taggerNamesVisible === VOID ? false : taggerNamesVisible;
    showNameAboveAll = showNameAboveAll === VOID ? false : showNameAboveAll;
    vaguePingsEnabled = vaguePingsEnabled === VOID ? false : vaguePingsEnabled;
    vaguePingRadiusMeters = vaguePingRadiusMeters === VOID ? 75.0 : vaguePingRadiusMeters;
    pingTargetFilter = pingTargetFilter === VOID ? PingTargetFilter_PING_ALL_getInstance() : pingTargetFilter;
    removePingsAfterSeconds = removePingsAfterSeconds === VOID ? 0 : removePingsAfterSeconds;
    outOfZoneGraceSeconds = outOfZoneGraceSeconds === VOID ? 20 : outOfZoneGraceSeconds;
    outOfZonePingEnabled = outOfZonePingEnabled === VOID ? false : outOfZonePingEnabled;
    itemsEconomyEnabled = itemsEconomyEnabled === VOID ? true : itemsEconomyEnabled;
    hiderShopEnabled = hiderShopEnabled === VOID ? true : hiderShopEnabled;
    creditsMode = creditsMode === VOID ? CreditsMode_REFILL_getInstance() : creditsMode;
    creditsPerMinute = creditsPerMinute === VOID ? 10 : creditsPerMinute;
    creditsPerTag = creditsPerTag === VOID ? 50 : creditsPerTag;
    startingCredits = startingCredits === VOID ? 300 : startingCredits;
    hiderCooldownSeconds = hiderCooldownSeconds === VOID ? 120 : hiderCooldownSeconds;
    seekerCooldownSeconds = seekerCooldownSeconds === VOID ? 0 : seekerCooldownSeconds;
    airdropsEnabled = airdropsEnabled === VOID ? false : airdropsEnabled;
    enabledItems = enabledItems === VOID ? toSet(get_entries()) : enabledItems;
    itemOverrides = itemOverrides === VOID ? emptyMap() : itemOverrides;
    zombieCureEnabled = zombieCureEnabled === VOID ? true : zombieCureEnabled;
    ctfTargetCaptures = ctfTargetCaptures === VOID ? 3 : ctfTargetCaptures;
    ctfPickupRangeMeters = ctfPickupRangeMeters === VOID ? 10.0 : ctfPickupRangeMeters;
    ctfNoGuardZoneMeters = ctfNoGuardZoneMeters === VOID ? 15.0 : ctfNoGuardZoneMeters;
    ctfCarrierVisible = ctfCarrierVisible === VOID ? false : ctfCarrierVisible;
    ctfDroppedReturnSeconds = ctfDroppedReturnSeconds === VOID ? 60 : ctfDroppedReturnSeconds;
    bombFuseSeconds = bombFuseSeconds === VOID ? 45 : bombFuseSeconds;
    meteorIntervalSeconds = meteorIntervalSeconds === VOID ? 14 : meteorIntervalSeconds;
    meteorRadiusMeters = meteorRadiusMeters === VOID ? 55.0 : meteorRadiusMeters;
    murderTasksRequired = murderTasksRequired === VOID ? 4 : murderTasksRequired;
    allowVirtualJoystick = allowVirtualJoystick === VOID ? false : allowVirtualJoystick;
    this.fa_1 = zoneCode;
    this.ga_1 = presetName;
    this.ha_1 = mode;
    this.ia_1 = transportMode;
    this.ja_1 = centerLat;
    this.ka_1 = centerLon;
    this.la_1 = zoneShape;
    this.ma_1 = customAreaPoints;
    this.na_1 = initialRadiusMeters;
    this.oa_1 = finalRadiusMeters;
    this.pa_1 = shrinkStages;
    this.qa_1 = customShrinkRadiiMeters;
    this.ra_1 = timeInLastZoneSeconds;
    this.sa_1 = transitionDurationSeconds;
    this.ta_1 = zoneMoveDurationSeconds;
    this.ua_1 = zoneShiftMode;
    this.va_1 = matchDurationMinutes;
    this.wa_1 = noTimeLimit;
    this.xa_1 = hidingDurationSeconds;
    this.ya_1 = secretRoles;
    this.za_1 = seekerCount;
    this.ab_1 = teamsLocked;
    this.bb_1 = taggingMethod;
    this.cb_1 = autoTagEnabled;
    this.db_1 = autoTagSeconds;
    this.eb_1 = autoTagDisputeConfirm;
    this.fb_1 = tagRadiusMeters;
    this.gb_1 = pingsEnabled;
    this.hb_1 = pingIntervalSeconds;
    this.ib_1 = dynamicEndgamePings;
    this.jb_1 = immediateFirstPing;
    this.kb_1 = pingWithNames;
    this.lb_1 = taggerNamesVisible;
    this.mb_1 = showNameAboveAll;
    this.nb_1 = vaguePingsEnabled;
    this.ob_1 = vaguePingRadiusMeters;
    this.pb_1 = pingTargetFilter;
    this.qb_1 = removePingsAfterSeconds;
    this.rb_1 = outOfZoneGraceSeconds;
    this.sb_1 = outOfZonePingEnabled;
    this.tb_1 = itemsEconomyEnabled;
    this.ub_1 = hiderShopEnabled;
    this.vb_1 = creditsMode;
    this.wb_1 = creditsPerMinute;
    this.xb_1 = creditsPerTag;
    this.yb_1 = startingCredits;
    this.zb_1 = hiderCooldownSeconds;
    this.ac_1 = seekerCooldownSeconds;
    this.bc_1 = airdropsEnabled;
    this.cc_1 = enabledItems;
    this.dc_1 = itemOverrides;
    this.ec_1 = zombieCureEnabled;
    this.fc_1 = ctfTargetCaptures;
    this.gc_1 = ctfPickupRangeMeters;
    this.hc_1 = ctfNoGuardZoneMeters;
    this.ic_1 = ctfCarrierVisible;
    this.jc_1 = ctfDroppedReturnSeconds;
    this.kc_1 = bombFuseSeconds;
    this.lc_1 = meteorIntervalSeconds;
    this.mc_1 = meteorRadiusMeters;
    this.nc_1 = murderTasksRequired;
    this.oc_1 = allowVirtualJoystick;
  }
  protoOf(MatchConfig).li = function (type) {
    var tmp0_safe_receiver = this.dc_1.f2(type.u5_1);
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.zl_1;
    return tmp1_elvis_lhs == null ? type.ng_1 : tmp1_elvis_lhs;
  };
  protoOf(MatchConfig).mi = function (type) {
    var tmp0_safe_receiver = this.dc_1.f2(type.u5_1);
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.am_1;
    return tmp1_elvis_lhs == null ? type.og_1 : tmp1_elvis_lhs;
  };
  protoOf(MatchConfig).oi = function (type) {
    var tmp0_safe_receiver = this.dc_1.f2(type.u5_1);
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.bm_1;
    return tmp1_elvis_lhs == null ? type.pg_1 : tmp1_elvis_lhs;
  };
  protoOf(MatchConfig).ni = function (type) {
    var tmp0_safe_receiver = this.dc_1.f2(type.u5_1);
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.cm_1;
    return tmp1_elvis_lhs == null ? type.qg_1 : tmp1_elvis_lhs;
  };
  protoOf(MatchConfig).ej = function (stage) {
    if (this.pa_1 <= 1 ? true : stage <= 1)
      return this.na_1;
    var clampedStage = coerceIn(stage, 2, this.pa_1);
    var shrinkIndex = clampedStage - 2 | 0;
    var customVal = getOrNull(this.qa_1, shrinkIndex);
    if (!(customVal == null) ? customVal > 0.0 : false) {
      return coerceIn_1(customVal, 15.0, coerceAtLeast(this.na_1, 30.0));
    }
    var t = (clampedStage - 1 | 0) / (this.pa_1 - 1 | 0);
    return coerceIn_1(this.na_1 + t * (this.oa_1 - this.na_1), 15.0, coerceAtLeast(this.na_1, 30.0));
  };
  protoOf(MatchConfig).dm = function (zoneCode, presetName, mode, transportMode, centerLat, centerLon, zoneShape, customAreaPoints, initialRadiusMeters, finalRadiusMeters, shrinkStages, customShrinkRadiiMeters, timeInLastZoneSeconds, transitionDurationSeconds, zoneMoveDurationSeconds, zoneShiftMode, matchDurationMinutes, noTimeLimit, hidingDurationSeconds, secretRoles, seekerCount, teamsLocked, taggingMethod, autoTagEnabled, autoTagSeconds, autoTagDisputeConfirm, tagRadiusMeters, pingsEnabled, pingIntervalSeconds, dynamicEndgamePings, immediateFirstPing, pingWithNames, taggerNamesVisible, showNameAboveAll, vaguePingsEnabled, vaguePingRadiusMeters, pingTargetFilter, removePingsAfterSeconds, outOfZoneGraceSeconds, outOfZonePingEnabled, itemsEconomyEnabled, hiderShopEnabled, creditsMode, creditsPerMinute, creditsPerTag, startingCredits, hiderCooldownSeconds, seekerCooldownSeconds, airdropsEnabled, enabledItems, itemOverrides, zombieCureEnabled, ctfTargetCaptures, ctfPickupRangeMeters, ctfNoGuardZoneMeters, ctfCarrierVisible, ctfDroppedReturnSeconds, bombFuseSeconds, meteorIntervalSeconds, meteorRadiusMeters, murderTasksRequired, allowVirtualJoystick) {
    return new MatchConfig(zoneCode, presetName, mode, transportMode, centerLat, centerLon, zoneShape, customAreaPoints, initialRadiusMeters, finalRadiusMeters, shrinkStages, customShrinkRadiiMeters, timeInLastZoneSeconds, transitionDurationSeconds, zoneMoveDurationSeconds, zoneShiftMode, matchDurationMinutes, noTimeLimit, hidingDurationSeconds, secretRoles, seekerCount, teamsLocked, taggingMethod, autoTagEnabled, autoTagSeconds, autoTagDisputeConfirm, tagRadiusMeters, pingsEnabled, pingIntervalSeconds, dynamicEndgamePings, immediateFirstPing, pingWithNames, taggerNamesVisible, showNameAboveAll, vaguePingsEnabled, vaguePingRadiusMeters, pingTargetFilter, removePingsAfterSeconds, outOfZoneGraceSeconds, outOfZonePingEnabled, itemsEconomyEnabled, hiderShopEnabled, creditsMode, creditsPerMinute, creditsPerTag, startingCredits, hiderCooldownSeconds, seekerCooldownSeconds, airdropsEnabled, enabledItems, itemOverrides, zombieCureEnabled, ctfTargetCaptures, ctfPickupRangeMeters, ctfNoGuardZoneMeters, ctfCarrierVisible, ctfDroppedReturnSeconds, bombFuseSeconds, meteorIntervalSeconds, meteorRadiusMeters, murderTasksRequired, allowVirtualJoystick);
  };
  protoOf(MatchConfig).ij = function (zoneCode, presetName, mode, transportMode, centerLat, centerLon, zoneShape, customAreaPoints, initialRadiusMeters, finalRadiusMeters, shrinkStages, customShrinkRadiiMeters, timeInLastZoneSeconds, transitionDurationSeconds, zoneMoveDurationSeconds, zoneShiftMode, matchDurationMinutes, noTimeLimit, hidingDurationSeconds, secretRoles, seekerCount, teamsLocked, taggingMethod, autoTagEnabled, autoTagSeconds, autoTagDisputeConfirm, tagRadiusMeters, pingsEnabled, pingIntervalSeconds, dynamicEndgamePings, immediateFirstPing, pingWithNames, taggerNamesVisible, showNameAboveAll, vaguePingsEnabled, vaguePingRadiusMeters, pingTargetFilter, removePingsAfterSeconds, outOfZoneGraceSeconds, outOfZonePingEnabled, itemsEconomyEnabled, hiderShopEnabled, creditsMode, creditsPerMinute, creditsPerTag, startingCredits, hiderCooldownSeconds, seekerCooldownSeconds, airdropsEnabled, enabledItems, itemOverrides, zombieCureEnabled, ctfTargetCaptures, ctfPickupRangeMeters, ctfNoGuardZoneMeters, ctfCarrierVisible, ctfDroppedReturnSeconds, bombFuseSeconds, meteorIntervalSeconds, meteorRadiusMeters, murderTasksRequired, allowVirtualJoystick, $super) {
    zoneCode = zoneCode === VOID ? this.fa_1 : zoneCode;
    presetName = presetName === VOID ? this.ga_1 : presetName;
    mode = mode === VOID ? this.ha_1 : mode;
    transportMode = transportMode === VOID ? this.ia_1 : transportMode;
    centerLat = centerLat === VOID ? this.ja_1 : centerLat;
    centerLon = centerLon === VOID ? this.ka_1 : centerLon;
    zoneShape = zoneShape === VOID ? this.la_1 : zoneShape;
    customAreaPoints = customAreaPoints === VOID ? this.ma_1 : customAreaPoints;
    initialRadiusMeters = initialRadiusMeters === VOID ? this.na_1 : initialRadiusMeters;
    finalRadiusMeters = finalRadiusMeters === VOID ? this.oa_1 : finalRadiusMeters;
    shrinkStages = shrinkStages === VOID ? this.pa_1 : shrinkStages;
    customShrinkRadiiMeters = customShrinkRadiiMeters === VOID ? this.qa_1 : customShrinkRadiiMeters;
    timeInLastZoneSeconds = timeInLastZoneSeconds === VOID ? this.ra_1 : timeInLastZoneSeconds;
    transitionDurationSeconds = transitionDurationSeconds === VOID ? this.sa_1 : transitionDurationSeconds;
    zoneMoveDurationSeconds = zoneMoveDurationSeconds === VOID ? this.ta_1 : zoneMoveDurationSeconds;
    zoneShiftMode = zoneShiftMode === VOID ? this.ua_1 : zoneShiftMode;
    matchDurationMinutes = matchDurationMinutes === VOID ? this.va_1 : matchDurationMinutes;
    noTimeLimit = noTimeLimit === VOID ? this.wa_1 : noTimeLimit;
    hidingDurationSeconds = hidingDurationSeconds === VOID ? this.xa_1 : hidingDurationSeconds;
    secretRoles = secretRoles === VOID ? this.ya_1 : secretRoles;
    seekerCount = seekerCount === VOID ? this.za_1 : seekerCount;
    teamsLocked = teamsLocked === VOID ? this.ab_1 : teamsLocked;
    taggingMethod = taggingMethod === VOID ? this.bb_1 : taggingMethod;
    autoTagEnabled = autoTagEnabled === VOID ? this.cb_1 : autoTagEnabled;
    autoTagSeconds = autoTagSeconds === VOID ? this.db_1 : autoTagSeconds;
    autoTagDisputeConfirm = autoTagDisputeConfirm === VOID ? this.eb_1 : autoTagDisputeConfirm;
    tagRadiusMeters = tagRadiusMeters === VOID ? this.fb_1 : tagRadiusMeters;
    pingsEnabled = pingsEnabled === VOID ? this.gb_1 : pingsEnabled;
    pingIntervalSeconds = pingIntervalSeconds === VOID ? this.hb_1 : pingIntervalSeconds;
    dynamicEndgamePings = dynamicEndgamePings === VOID ? this.ib_1 : dynamicEndgamePings;
    immediateFirstPing = immediateFirstPing === VOID ? this.jb_1 : immediateFirstPing;
    pingWithNames = pingWithNames === VOID ? this.kb_1 : pingWithNames;
    taggerNamesVisible = taggerNamesVisible === VOID ? this.lb_1 : taggerNamesVisible;
    showNameAboveAll = showNameAboveAll === VOID ? this.mb_1 : showNameAboveAll;
    vaguePingsEnabled = vaguePingsEnabled === VOID ? this.nb_1 : vaguePingsEnabled;
    vaguePingRadiusMeters = vaguePingRadiusMeters === VOID ? this.ob_1 : vaguePingRadiusMeters;
    pingTargetFilter = pingTargetFilter === VOID ? this.pb_1 : pingTargetFilter;
    removePingsAfterSeconds = removePingsAfterSeconds === VOID ? this.qb_1 : removePingsAfterSeconds;
    outOfZoneGraceSeconds = outOfZoneGraceSeconds === VOID ? this.rb_1 : outOfZoneGraceSeconds;
    outOfZonePingEnabled = outOfZonePingEnabled === VOID ? this.sb_1 : outOfZonePingEnabled;
    itemsEconomyEnabled = itemsEconomyEnabled === VOID ? this.tb_1 : itemsEconomyEnabled;
    hiderShopEnabled = hiderShopEnabled === VOID ? this.ub_1 : hiderShopEnabled;
    creditsMode = creditsMode === VOID ? this.vb_1 : creditsMode;
    creditsPerMinute = creditsPerMinute === VOID ? this.wb_1 : creditsPerMinute;
    creditsPerTag = creditsPerTag === VOID ? this.xb_1 : creditsPerTag;
    startingCredits = startingCredits === VOID ? this.yb_1 : startingCredits;
    hiderCooldownSeconds = hiderCooldownSeconds === VOID ? this.zb_1 : hiderCooldownSeconds;
    seekerCooldownSeconds = seekerCooldownSeconds === VOID ? this.ac_1 : seekerCooldownSeconds;
    airdropsEnabled = airdropsEnabled === VOID ? this.bc_1 : airdropsEnabled;
    enabledItems = enabledItems === VOID ? this.cc_1 : enabledItems;
    itemOverrides = itemOverrides === VOID ? this.dc_1 : itemOverrides;
    zombieCureEnabled = zombieCureEnabled === VOID ? this.ec_1 : zombieCureEnabled;
    ctfTargetCaptures = ctfTargetCaptures === VOID ? this.fc_1 : ctfTargetCaptures;
    ctfPickupRangeMeters = ctfPickupRangeMeters === VOID ? this.gc_1 : ctfPickupRangeMeters;
    ctfNoGuardZoneMeters = ctfNoGuardZoneMeters === VOID ? this.hc_1 : ctfNoGuardZoneMeters;
    ctfCarrierVisible = ctfCarrierVisible === VOID ? this.ic_1 : ctfCarrierVisible;
    ctfDroppedReturnSeconds = ctfDroppedReturnSeconds === VOID ? this.jc_1 : ctfDroppedReturnSeconds;
    bombFuseSeconds = bombFuseSeconds === VOID ? this.kc_1 : bombFuseSeconds;
    meteorIntervalSeconds = meteorIntervalSeconds === VOID ? this.lc_1 : meteorIntervalSeconds;
    meteorRadiusMeters = meteorRadiusMeters === VOID ? this.mc_1 : meteorRadiusMeters;
    murderTasksRequired = murderTasksRequired === VOID ? this.nc_1 : murderTasksRequired;
    allowVirtualJoystick = allowVirtualJoystick === VOID ? this.oc_1 : allowVirtualJoystick;
    return $super === VOID ? this.dm(zoneCode, presetName, mode, transportMode, centerLat, centerLon, zoneShape, customAreaPoints, initialRadiusMeters, finalRadiusMeters, shrinkStages, customShrinkRadiiMeters, timeInLastZoneSeconds, transitionDurationSeconds, zoneMoveDurationSeconds, zoneShiftMode, matchDurationMinutes, noTimeLimit, hidingDurationSeconds, secretRoles, seekerCount, teamsLocked, taggingMethod, autoTagEnabled, autoTagSeconds, autoTagDisputeConfirm, tagRadiusMeters, pingsEnabled, pingIntervalSeconds, dynamicEndgamePings, immediateFirstPing, pingWithNames, taggerNamesVisible, showNameAboveAll, vaguePingsEnabled, vaguePingRadiusMeters, pingTargetFilter, removePingsAfterSeconds, outOfZoneGraceSeconds, outOfZonePingEnabled, itemsEconomyEnabled, hiderShopEnabled, creditsMode, creditsPerMinute, creditsPerTag, startingCredits, hiderCooldownSeconds, seekerCooldownSeconds, airdropsEnabled, enabledItems, itemOverrides, zombieCureEnabled, ctfTargetCaptures, ctfPickupRangeMeters, ctfNoGuardZoneMeters, ctfCarrierVisible, ctfDroppedReturnSeconds, bombFuseSeconds, meteorIntervalSeconds, meteorRadiusMeters, murderTasksRequired, allowVirtualJoystick) : $super.dm.call(this, zoneCode, presetName, mode, transportMode, centerLat, centerLon, zoneShape, customAreaPoints, initialRadiusMeters, finalRadiusMeters, shrinkStages, customShrinkRadiiMeters, timeInLastZoneSeconds, transitionDurationSeconds, zoneMoveDurationSeconds, zoneShiftMode, matchDurationMinutes, noTimeLimit, hidingDurationSeconds, secretRoles, seekerCount, teamsLocked, taggingMethod, autoTagEnabled, autoTagSeconds, autoTagDisputeConfirm, tagRadiusMeters, pingsEnabled, pingIntervalSeconds, dynamicEndgamePings, immediateFirstPing, pingWithNames, taggerNamesVisible, showNameAboveAll, vaguePingsEnabled, vaguePingRadiusMeters, pingTargetFilter, removePingsAfterSeconds, outOfZoneGraceSeconds, outOfZonePingEnabled, itemsEconomyEnabled, hiderShopEnabled, creditsMode, creditsPerMinute, creditsPerTag, startingCredits, hiderCooldownSeconds, seekerCooldownSeconds, airdropsEnabled, enabledItems, itemOverrides, zombieCureEnabled, ctfTargetCaptures, ctfPickupRangeMeters, ctfNoGuardZoneMeters, ctfCarrierVisible, ctfDroppedReturnSeconds, bombFuseSeconds, meteorIntervalSeconds, meteorRadiusMeters, murderTasksRequired, allowVirtualJoystick);
  };
  protoOf(MatchConfig).toString = function () {
    return 'MatchConfig(zoneCode=' + this.fa_1 + ', presetName=' + this.ga_1 + ', mode=' + this.ha_1 + ', transportMode=' + this.ia_1 + ', centerLat=' + this.ja_1 + ', centerLon=' + this.ka_1 + ', zoneShape=' + this.la_1 + ', customAreaPoints=' + this.ma_1 + ', initialRadiusMeters=' + this.na_1 + ', finalRadiusMeters=' + this.oa_1 + ', shrinkStages=' + this.pa_1 + ', customShrinkRadiiMeters=' + this.qa_1 + ', timeInLastZoneSeconds=' + this.ra_1 + ', transitionDurationSeconds=' + this.sa_1 + ', zoneMoveDurationSeconds=' + this.ta_1 + ', zoneShiftMode=' + this.ua_1 + ', matchDurationMinutes=' + this.va_1 + ', noTimeLimit=' + this.wa_1 + ', hidingDurationSeconds=' + this.xa_1 + ', secretRoles=' + this.ya_1 + ', seekerCount=' + this.za_1 + ', teamsLocked=' + this.ab_1 + ', taggingMethod=' + this.bb_1 + ', autoTagEnabled=' + this.cb_1 + ', autoTagSeconds=' + this.db_1 + ', autoTagDisputeConfirm=' + this.eb_1 + ', tagRadiusMeters=' + this.fb_1 + ', pingsEnabled=' + this.gb_1 + ', pingIntervalSeconds=' + this.hb_1 + ', dynamicEndgamePings=' + this.ib_1 + ', immediateFirstPing=' + this.jb_1 + ', pingWithNames=' + this.kb_1 + ', taggerNamesVisible=' + this.lb_1 + ', showNameAboveAll=' + this.mb_1 + ', vaguePingsEnabled=' + this.nb_1 + ', vaguePingRadiusMeters=' + this.ob_1 + ', pingTargetFilter=' + this.pb_1 + ', removePingsAfterSeconds=' + this.qb_1 + ', outOfZoneGraceSeconds=' + this.rb_1 + ', outOfZonePingEnabled=' + this.sb_1 + ', itemsEconomyEnabled=' + this.tb_1 + ', hiderShopEnabled=' + this.ub_1 + ', creditsMode=' + this.vb_1 + ', creditsPerMinute=' + this.wb_1 + ', creditsPerTag=' + this.xb_1 + ', startingCredits=' + this.yb_1 + ', hiderCooldownSeconds=' + this.zb_1 + ', seekerCooldownSeconds=' + this.ac_1 + ', airdropsEnabled=' + this.bc_1 + ', enabledItems=' + this.cc_1 + ', itemOverrides=' + this.dc_1 + ', zombieCureEnabled=' + this.ec_1 + ', ctfTargetCaptures=' + this.fc_1 + ', ctfPickupRangeMeters=' + this.gc_1 + ', ctfNoGuardZoneMeters=' + this.hc_1 + ', ctfCarrierVisible=' + this.ic_1 + ', ctfDroppedReturnSeconds=' + this.jc_1 + ', bombFuseSeconds=' + this.kc_1 + ', meteorIntervalSeconds=' + this.lc_1 + ', meteorRadiusMeters=' + this.mc_1 + ', murderTasksRequired=' + this.nc_1 + ', allowVirtualJoystick=' + this.oc_1 + ')';
  };
  protoOf(MatchConfig).hashCode = function () {
    var result = getStringHashCode(this.fa_1);
    result = imul(result, 31) + getStringHashCode(this.ga_1) | 0;
    result = imul(result, 31) + this.ha_1.hashCode() | 0;
    result = imul(result, 31) + this.ia_1.hashCode() | 0;
    result = imul(result, 31) + getNumberHashCode(this.ja_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.ka_1) | 0;
    result = imul(result, 31) + this.la_1.hashCode() | 0;
    result = imul(result, 31) + hashCode(this.ma_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.na_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.oa_1) | 0;
    result = imul(result, 31) + this.pa_1 | 0;
    result = imul(result, 31) + hashCode(this.qa_1) | 0;
    result = imul(result, 31) + this.ra_1 | 0;
    result = imul(result, 31) + this.sa_1 | 0;
    result = imul(result, 31) + this.ta_1 | 0;
    result = imul(result, 31) + this.ua_1.hashCode() | 0;
    result = imul(result, 31) + this.va_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.wa_1) | 0;
    result = imul(result, 31) + this.xa_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.ya_1) | 0;
    result = imul(result, 31) + this.za_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.ab_1) | 0;
    result = imul(result, 31) + this.bb_1.hashCode() | 0;
    result = imul(result, 31) + getBooleanHashCode(this.cb_1) | 0;
    result = imul(result, 31) + this.db_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.eb_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.fb_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.gb_1) | 0;
    result = imul(result, 31) + this.hb_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.ib_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.jb_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.kb_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.lb_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.mb_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.nb_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.ob_1) | 0;
    result = imul(result, 31) + this.pb_1.hashCode() | 0;
    result = imul(result, 31) + this.qb_1 | 0;
    result = imul(result, 31) + this.rb_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.sb_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.tb_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.ub_1) | 0;
    result = imul(result, 31) + this.vb_1.hashCode() | 0;
    result = imul(result, 31) + this.wb_1 | 0;
    result = imul(result, 31) + this.xb_1 | 0;
    result = imul(result, 31) + this.yb_1 | 0;
    result = imul(result, 31) + this.zb_1 | 0;
    result = imul(result, 31) + this.ac_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.bc_1) | 0;
    result = imul(result, 31) + hashCode(this.cc_1) | 0;
    result = imul(result, 31) + hashCode(this.dc_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.ec_1) | 0;
    result = imul(result, 31) + this.fc_1 | 0;
    result = imul(result, 31) + getNumberHashCode(this.gc_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.hc_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.ic_1) | 0;
    result = imul(result, 31) + this.jc_1 | 0;
    result = imul(result, 31) + this.kc_1 | 0;
    result = imul(result, 31) + this.lc_1 | 0;
    result = imul(result, 31) + getNumberHashCode(this.mc_1) | 0;
    result = imul(result, 31) + this.nc_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.oc_1) | 0;
    return result;
  };
  protoOf(MatchConfig).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof MatchConfig))
      return false;
    var tmp0_other_with_cast = other instanceof MatchConfig ? other : THROW_CCE();
    if (!(this.fa_1 === tmp0_other_with_cast.fa_1))
      return false;
    if (!(this.ga_1 === tmp0_other_with_cast.ga_1))
      return false;
    if (!this.ha_1.equals(tmp0_other_with_cast.ha_1))
      return false;
    if (!this.ia_1.equals(tmp0_other_with_cast.ia_1))
      return false;
    if (!equals(this.ja_1, tmp0_other_with_cast.ja_1))
      return false;
    if (!equals(this.ka_1, tmp0_other_with_cast.ka_1))
      return false;
    if (!this.la_1.equals(tmp0_other_with_cast.la_1))
      return false;
    if (!equals(this.ma_1, tmp0_other_with_cast.ma_1))
      return false;
    if (!equals(this.na_1, tmp0_other_with_cast.na_1))
      return false;
    if (!equals(this.oa_1, tmp0_other_with_cast.oa_1))
      return false;
    if (!(this.pa_1 === tmp0_other_with_cast.pa_1))
      return false;
    if (!equals(this.qa_1, tmp0_other_with_cast.qa_1))
      return false;
    if (!(this.ra_1 === tmp0_other_with_cast.ra_1))
      return false;
    if (!(this.sa_1 === tmp0_other_with_cast.sa_1))
      return false;
    if (!(this.ta_1 === tmp0_other_with_cast.ta_1))
      return false;
    if (!this.ua_1.equals(tmp0_other_with_cast.ua_1))
      return false;
    if (!(this.va_1 === tmp0_other_with_cast.va_1))
      return false;
    if (!(this.wa_1 === tmp0_other_with_cast.wa_1))
      return false;
    if (!(this.xa_1 === tmp0_other_with_cast.xa_1))
      return false;
    if (!(this.ya_1 === tmp0_other_with_cast.ya_1))
      return false;
    if (!(this.za_1 === tmp0_other_with_cast.za_1))
      return false;
    if (!(this.ab_1 === tmp0_other_with_cast.ab_1))
      return false;
    if (!this.bb_1.equals(tmp0_other_with_cast.bb_1))
      return false;
    if (!(this.cb_1 === tmp0_other_with_cast.cb_1))
      return false;
    if (!(this.db_1 === tmp0_other_with_cast.db_1))
      return false;
    if (!(this.eb_1 === tmp0_other_with_cast.eb_1))
      return false;
    if (!equals(this.fb_1, tmp0_other_with_cast.fb_1))
      return false;
    if (!(this.gb_1 === tmp0_other_with_cast.gb_1))
      return false;
    if (!(this.hb_1 === tmp0_other_with_cast.hb_1))
      return false;
    if (!(this.ib_1 === tmp0_other_with_cast.ib_1))
      return false;
    if (!(this.jb_1 === tmp0_other_with_cast.jb_1))
      return false;
    if (!(this.kb_1 === tmp0_other_with_cast.kb_1))
      return false;
    if (!(this.lb_1 === tmp0_other_with_cast.lb_1))
      return false;
    if (!(this.mb_1 === tmp0_other_with_cast.mb_1))
      return false;
    if (!(this.nb_1 === tmp0_other_with_cast.nb_1))
      return false;
    if (!equals(this.ob_1, tmp0_other_with_cast.ob_1))
      return false;
    if (!this.pb_1.equals(tmp0_other_with_cast.pb_1))
      return false;
    if (!(this.qb_1 === tmp0_other_with_cast.qb_1))
      return false;
    if (!(this.rb_1 === tmp0_other_with_cast.rb_1))
      return false;
    if (!(this.sb_1 === tmp0_other_with_cast.sb_1))
      return false;
    if (!(this.tb_1 === tmp0_other_with_cast.tb_1))
      return false;
    if (!(this.ub_1 === tmp0_other_with_cast.ub_1))
      return false;
    if (!this.vb_1.equals(tmp0_other_with_cast.vb_1))
      return false;
    if (!(this.wb_1 === tmp0_other_with_cast.wb_1))
      return false;
    if (!(this.xb_1 === tmp0_other_with_cast.xb_1))
      return false;
    if (!(this.yb_1 === tmp0_other_with_cast.yb_1))
      return false;
    if (!(this.zb_1 === tmp0_other_with_cast.zb_1))
      return false;
    if (!(this.ac_1 === tmp0_other_with_cast.ac_1))
      return false;
    if (!(this.bc_1 === tmp0_other_with_cast.bc_1))
      return false;
    if (!equals(this.cc_1, tmp0_other_with_cast.cc_1))
      return false;
    if (!equals(this.dc_1, tmp0_other_with_cast.dc_1))
      return false;
    if (!(this.ec_1 === tmp0_other_with_cast.ec_1))
      return false;
    if (!(this.fc_1 === tmp0_other_with_cast.fc_1))
      return false;
    if (!equals(this.gc_1, tmp0_other_with_cast.gc_1))
      return false;
    if (!equals(this.hc_1, tmp0_other_with_cast.hc_1))
      return false;
    if (!(this.ic_1 === tmp0_other_with_cast.ic_1))
      return false;
    if (!(this.jc_1 === tmp0_other_with_cast.jc_1))
      return false;
    if (!(this.kc_1 === tmp0_other_with_cast.kc_1))
      return false;
    if (!(this.lc_1 === tmp0_other_with_cast.lc_1))
      return false;
    if (!equals(this.mc_1, tmp0_other_with_cast.mc_1))
      return false;
    if (!(this.nc_1 === tmp0_other_with_cast.nc_1))
      return false;
    if (!(this.oc_1 === tmp0_other_with_cast.oc_1))
      return false;
    return true;
  };
  function MatchState(matchId, config, phase, countdownEndsAt, startedAt, hidingEndsAt, matchEndsAt, currentStage, nextShrinkAt, currentZoneLat, currentZoneLon, currentZoneRadiusMeters, nextZoneLat, nextZoneLon, nextZoneRadiusMeters, zoneMoveStartLat, zoneMoveStartLon, zoneMoveStartRadiusMeters, zoneMoveTargetLat, zoneMoveTargetLon, zoneMoveTargetRadiusMeters, zoneMoveStartedAt, zoneMoveEndsAt, nextPingAt, lastPingWaveAt, lastCoinTickAt, meetingPoint, players, deployedObjects, airdrops, meteors, tasks, flags, redScore, blueScore, cureZone, bombFuseEndsAt, activeDisputes, chatMessages, quickPings, alerts, winnerTitle, winnerSubtitle, rolesRevealed, sequence) {
    matchId = matchId === VOID ? Companion_instance_1.jj().toString() : matchId;
    config = config === VOID ? new MatchConfig() : config;
    phase = phase === VOID ? MatchPhase_LOBBY_getInstance() : phase;
    countdownEndsAt = countdownEndsAt === VOID ? new Long(0, 0) : countdownEndsAt;
    startedAt = startedAt === VOID ? new Long(0, 0) : startedAt;
    hidingEndsAt = hidingEndsAt === VOID ? new Long(0, 0) : hidingEndsAt;
    matchEndsAt = matchEndsAt === VOID ? new Long(0, 0) : matchEndsAt;
    currentStage = currentStage === VOID ? 1 : currentStage;
    nextShrinkAt = nextShrinkAt === VOID ? new Long(0, 0) : nextShrinkAt;
    currentZoneLat = currentZoneLat === VOID ? config.ja_1 : currentZoneLat;
    currentZoneLon = currentZoneLon === VOID ? config.ka_1 : currentZoneLon;
    currentZoneRadiusMeters = currentZoneRadiusMeters === VOID ? config.na_1 : currentZoneRadiusMeters;
    nextZoneLat = nextZoneLat === VOID ? config.ja_1 : nextZoneLat;
    nextZoneLon = nextZoneLon === VOID ? config.ka_1 : nextZoneLon;
    nextZoneRadiusMeters = nextZoneRadiusMeters === VOID ? config.na_1 : nextZoneRadiusMeters;
    zoneMoveStartLat = zoneMoveStartLat === VOID ? config.ja_1 : zoneMoveStartLat;
    zoneMoveStartLon = zoneMoveStartLon === VOID ? config.ka_1 : zoneMoveStartLon;
    zoneMoveStartRadiusMeters = zoneMoveStartRadiusMeters === VOID ? config.na_1 : zoneMoveStartRadiusMeters;
    zoneMoveTargetLat = zoneMoveTargetLat === VOID ? config.ja_1 : zoneMoveTargetLat;
    zoneMoveTargetLon = zoneMoveTargetLon === VOID ? config.ka_1 : zoneMoveTargetLon;
    zoneMoveTargetRadiusMeters = zoneMoveTargetRadiusMeters === VOID ? config.na_1 : zoneMoveTargetRadiusMeters;
    zoneMoveStartedAt = zoneMoveStartedAt === VOID ? new Long(0, 0) : zoneMoveStartedAt;
    zoneMoveEndsAt = zoneMoveEndsAt === VOID ? new Long(0, 0) : zoneMoveEndsAt;
    nextPingAt = nextPingAt === VOID ? new Long(0, 0) : nextPingAt;
    lastPingWaveAt = lastPingWaveAt === VOID ? new Long(0, 0) : lastPingWaveAt;
    lastCoinTickAt = lastCoinTickAt === VOID ? new Long(0, 0) : lastCoinTickAt;
    meetingPoint = meetingPoint === VOID ? null : meetingPoint;
    players = players === VOID ? emptyList() : players;
    deployedObjects = deployedObjects === VOID ? emptyList() : deployedObjects;
    airdrops = airdrops === VOID ? emptyList() : airdrops;
    meteors = meteors === VOID ? emptyList() : meteors;
    tasks = tasks === VOID ? emptyList() : tasks;
    flags = flags === VOID ? emptyList() : flags;
    redScore = redScore === VOID ? 0 : redScore;
    blueScore = blueScore === VOID ? 0 : blueScore;
    cureZone = cureZone === VOID ? new CureZoneState() : cureZone;
    bombFuseEndsAt = bombFuseEndsAt === VOID ? new Long(0, 0) : bombFuseEndsAt;
    activeDisputes = activeDisputes === VOID ? emptyList() : activeDisputes;
    chatMessages = chatMessages === VOID ? emptyList() : chatMessages;
    quickPings = quickPings === VOID ? emptyList() : quickPings;
    alerts = alerts === VOID ? emptyList() : alerts;
    winnerTitle = winnerTitle === VOID ? '' : winnerTitle;
    winnerSubtitle = winnerSubtitle === VOID ? '' : winnerSubtitle;
    rolesRevealed = rolesRevealed === VOID ? true : rolesRevealed;
    sequence = sequence === VOID ? new Long(0, 0) : sequence;
    this.m8_1 = matchId;
    this.n8_1 = config;
    this.o8_1 = phase;
    this.p8_1 = countdownEndsAt;
    this.q8_1 = startedAt;
    this.r8_1 = hidingEndsAt;
    this.s8_1 = matchEndsAt;
    this.t8_1 = currentStage;
    this.u8_1 = nextShrinkAt;
    this.v8_1 = currentZoneLat;
    this.w8_1 = currentZoneLon;
    this.x8_1 = currentZoneRadiusMeters;
    this.y8_1 = nextZoneLat;
    this.z8_1 = nextZoneLon;
    this.a9_1 = nextZoneRadiusMeters;
    this.b9_1 = zoneMoveStartLat;
    this.c9_1 = zoneMoveStartLon;
    this.d9_1 = zoneMoveStartRadiusMeters;
    this.e9_1 = zoneMoveTargetLat;
    this.f9_1 = zoneMoveTargetLon;
    this.g9_1 = zoneMoveTargetRadiusMeters;
    this.h9_1 = zoneMoveStartedAt;
    this.i9_1 = zoneMoveEndsAt;
    this.j9_1 = nextPingAt;
    this.k9_1 = lastPingWaveAt;
    this.l9_1 = lastCoinTickAt;
    this.m9_1 = meetingPoint;
    this.n9_1 = players;
    this.o9_1 = deployedObjects;
    this.p9_1 = airdrops;
    this.q9_1 = meteors;
    this.r9_1 = tasks;
    this.s9_1 = flags;
    this.t9_1 = redScore;
    this.u9_1 = blueScore;
    this.v9_1 = cureZone;
    this.w9_1 = bombFuseEndsAt;
    this.x9_1 = activeDisputes;
    this.y9_1 = chatMessages;
    this.z9_1 = quickPings;
    this.aa_1 = alerts;
    this.ba_1 = winnerTitle;
    this.ca_1 = winnerSubtitle;
    this.da_1 = rolesRevealed;
    this.ea_1 = sequence;
  }
  protoOf(MatchState).ck = function (now) {
    var tmp;
    if (this.i9_1.j5(this.h9_1) > 0) {
      var containsLower = this.h9_1;
      tmp = now.j5(this.i9_1) <= 0 ? containsLower.j5(now) <= 0 : false;
    } else {
      tmp = false;
    }
    if (tmp) {
      var progress = coerceIn_1(now.f6(this.h9_1).a6() / this.i9_1.f6(this.h9_1).a6(), 0.0, 1.0);
      var lat = this.b9_1 + progress * (this.e9_1 - this.b9_1);
      var lon = this.c9_1 + progress * (this.f9_1 - this.c9_1);
      var radius = this.d9_1 + progress * (this.g9_1 - this.d9_1);
      return new Triple(lat, lon, radius);
    }
    return new Triple(this.v8_1, this.w8_1, this.x8_1);
  };
  protoOf(MatchState).em = function (matchId, config, phase, countdownEndsAt, startedAt, hidingEndsAt, matchEndsAt, currentStage, nextShrinkAt, currentZoneLat, currentZoneLon, currentZoneRadiusMeters, nextZoneLat, nextZoneLon, nextZoneRadiusMeters, zoneMoveStartLat, zoneMoveStartLon, zoneMoveStartRadiusMeters, zoneMoveTargetLat, zoneMoveTargetLon, zoneMoveTargetRadiusMeters, zoneMoveStartedAt, zoneMoveEndsAt, nextPingAt, lastPingWaveAt, lastCoinTickAt, meetingPoint, players, deployedObjects, airdrops, meteors, tasks, flags, redScore, blueScore, cureZone, bombFuseEndsAt, activeDisputes, chatMessages, quickPings, alerts, winnerTitle, winnerSubtitle, rolesRevealed, sequence) {
    return new MatchState(matchId, config, phase, countdownEndsAt, startedAt, hidingEndsAt, matchEndsAt, currentStage, nextShrinkAt, currentZoneLat, currentZoneLon, currentZoneRadiusMeters, nextZoneLat, nextZoneLon, nextZoneRadiusMeters, zoneMoveStartLat, zoneMoveStartLon, zoneMoveStartRadiusMeters, zoneMoveTargetLat, zoneMoveTargetLon, zoneMoveTargetRadiusMeters, zoneMoveStartedAt, zoneMoveEndsAt, nextPingAt, lastPingWaveAt, lastCoinTickAt, meetingPoint, players, deployedObjects, airdrops, meteors, tasks, flags, redScore, blueScore, cureZone, bombFuseEndsAt, activeDisputes, chatMessages, quickPings, alerts, winnerTitle, winnerSubtitle, rolesRevealed, sequence);
  };
  protoOf(MatchState).eh = function (matchId, config, phase, countdownEndsAt, startedAt, hidingEndsAt, matchEndsAt, currentStage, nextShrinkAt, currentZoneLat, currentZoneLon, currentZoneRadiusMeters, nextZoneLat, nextZoneLon, nextZoneRadiusMeters, zoneMoveStartLat, zoneMoveStartLon, zoneMoveStartRadiusMeters, zoneMoveTargetLat, zoneMoveTargetLon, zoneMoveTargetRadiusMeters, zoneMoveStartedAt, zoneMoveEndsAt, nextPingAt, lastPingWaveAt, lastCoinTickAt, meetingPoint, players, deployedObjects, airdrops, meteors, tasks, flags, redScore, blueScore, cureZone, bombFuseEndsAt, activeDisputes, chatMessages, quickPings, alerts, winnerTitle, winnerSubtitle, rolesRevealed, sequence, $super) {
    matchId = matchId === VOID ? this.m8_1 : matchId;
    config = config === VOID ? this.n8_1 : config;
    phase = phase === VOID ? this.o8_1 : phase;
    countdownEndsAt = countdownEndsAt === VOID ? this.p8_1 : countdownEndsAt;
    startedAt = startedAt === VOID ? this.q8_1 : startedAt;
    hidingEndsAt = hidingEndsAt === VOID ? this.r8_1 : hidingEndsAt;
    matchEndsAt = matchEndsAt === VOID ? this.s8_1 : matchEndsAt;
    currentStage = currentStage === VOID ? this.t8_1 : currentStage;
    nextShrinkAt = nextShrinkAt === VOID ? this.u8_1 : nextShrinkAt;
    currentZoneLat = currentZoneLat === VOID ? this.v8_1 : currentZoneLat;
    currentZoneLon = currentZoneLon === VOID ? this.w8_1 : currentZoneLon;
    currentZoneRadiusMeters = currentZoneRadiusMeters === VOID ? this.x8_1 : currentZoneRadiusMeters;
    nextZoneLat = nextZoneLat === VOID ? this.y8_1 : nextZoneLat;
    nextZoneLon = nextZoneLon === VOID ? this.z8_1 : nextZoneLon;
    nextZoneRadiusMeters = nextZoneRadiusMeters === VOID ? this.a9_1 : nextZoneRadiusMeters;
    zoneMoveStartLat = zoneMoveStartLat === VOID ? this.b9_1 : zoneMoveStartLat;
    zoneMoveStartLon = zoneMoveStartLon === VOID ? this.c9_1 : zoneMoveStartLon;
    zoneMoveStartRadiusMeters = zoneMoveStartRadiusMeters === VOID ? this.d9_1 : zoneMoveStartRadiusMeters;
    zoneMoveTargetLat = zoneMoveTargetLat === VOID ? this.e9_1 : zoneMoveTargetLat;
    zoneMoveTargetLon = zoneMoveTargetLon === VOID ? this.f9_1 : zoneMoveTargetLon;
    zoneMoveTargetRadiusMeters = zoneMoveTargetRadiusMeters === VOID ? this.g9_1 : zoneMoveTargetRadiusMeters;
    zoneMoveStartedAt = zoneMoveStartedAt === VOID ? this.h9_1 : zoneMoveStartedAt;
    zoneMoveEndsAt = zoneMoveEndsAt === VOID ? this.i9_1 : zoneMoveEndsAt;
    nextPingAt = nextPingAt === VOID ? this.j9_1 : nextPingAt;
    lastPingWaveAt = lastPingWaveAt === VOID ? this.k9_1 : lastPingWaveAt;
    lastCoinTickAt = lastCoinTickAt === VOID ? this.l9_1 : lastCoinTickAt;
    meetingPoint = meetingPoint === VOID ? this.m9_1 : meetingPoint;
    players = players === VOID ? this.n9_1 : players;
    deployedObjects = deployedObjects === VOID ? this.o9_1 : deployedObjects;
    airdrops = airdrops === VOID ? this.p9_1 : airdrops;
    meteors = meteors === VOID ? this.q9_1 : meteors;
    tasks = tasks === VOID ? this.r9_1 : tasks;
    flags = flags === VOID ? this.s9_1 : flags;
    redScore = redScore === VOID ? this.t9_1 : redScore;
    blueScore = blueScore === VOID ? this.u9_1 : blueScore;
    cureZone = cureZone === VOID ? this.v9_1 : cureZone;
    bombFuseEndsAt = bombFuseEndsAt === VOID ? this.w9_1 : bombFuseEndsAt;
    activeDisputes = activeDisputes === VOID ? this.x9_1 : activeDisputes;
    chatMessages = chatMessages === VOID ? this.y9_1 : chatMessages;
    quickPings = quickPings === VOID ? this.z9_1 : quickPings;
    alerts = alerts === VOID ? this.aa_1 : alerts;
    winnerTitle = winnerTitle === VOID ? this.ba_1 : winnerTitle;
    winnerSubtitle = winnerSubtitle === VOID ? this.ca_1 : winnerSubtitle;
    rolesRevealed = rolesRevealed === VOID ? this.da_1 : rolesRevealed;
    sequence = sequence === VOID ? this.ea_1 : sequence;
    return $super === VOID ? this.em(matchId, config, phase, countdownEndsAt, startedAt, hidingEndsAt, matchEndsAt, currentStage, nextShrinkAt, currentZoneLat, currentZoneLon, currentZoneRadiusMeters, nextZoneLat, nextZoneLon, nextZoneRadiusMeters, zoneMoveStartLat, zoneMoveStartLon, zoneMoveStartRadiusMeters, zoneMoveTargetLat, zoneMoveTargetLon, zoneMoveTargetRadiusMeters, zoneMoveStartedAt, zoneMoveEndsAt, nextPingAt, lastPingWaveAt, lastCoinTickAt, meetingPoint, players, deployedObjects, airdrops, meteors, tasks, flags, redScore, blueScore, cureZone, bombFuseEndsAt, activeDisputes, chatMessages, quickPings, alerts, winnerTitle, winnerSubtitle, rolesRevealed, sequence) : $super.em.call(this, matchId, config, phase, countdownEndsAt, startedAt, hidingEndsAt, matchEndsAt, currentStage, nextShrinkAt, currentZoneLat, currentZoneLon, currentZoneRadiusMeters, nextZoneLat, nextZoneLon, nextZoneRadiusMeters, zoneMoveStartLat, zoneMoveStartLon, zoneMoveStartRadiusMeters, zoneMoveTargetLat, zoneMoveTargetLon, zoneMoveTargetRadiusMeters, zoneMoveStartedAt, zoneMoveEndsAt, nextPingAt, lastPingWaveAt, lastCoinTickAt, meetingPoint, players, deployedObjects, airdrops, meteors, tasks, flags, redScore, blueScore, cureZone, bombFuseEndsAt, activeDisputes, chatMessages, quickPings, alerts, winnerTitle, winnerSubtitle, rolesRevealed, sequence);
  };
  protoOf(MatchState).toString = function () {
    return 'MatchState(matchId=' + this.m8_1 + ', config=' + this.n8_1 + ', phase=' + this.o8_1 + ', countdownEndsAt=' + this.p8_1.toString() + ', startedAt=' + this.q8_1.toString() + ', hidingEndsAt=' + this.r8_1.toString() + ', matchEndsAt=' + this.s8_1.toString() + ', currentStage=' + this.t8_1 + ', nextShrinkAt=' + this.u8_1.toString() + ', currentZoneLat=' + this.v8_1 + ', currentZoneLon=' + this.w8_1 + ', currentZoneRadiusMeters=' + this.x8_1 + ', nextZoneLat=' + this.y8_1 + ', nextZoneLon=' + this.z8_1 + ', nextZoneRadiusMeters=' + this.a9_1 + ', zoneMoveStartLat=' + this.b9_1 + ', zoneMoveStartLon=' + this.c9_1 + ', zoneMoveStartRadiusMeters=' + this.d9_1 + ', zoneMoveTargetLat=' + this.e9_1 + ', zoneMoveTargetLon=' + this.f9_1 + ', zoneMoveTargetRadiusMeters=' + this.g9_1 + ', zoneMoveStartedAt=' + this.h9_1.toString() + ', zoneMoveEndsAt=' + this.i9_1.toString() + ', nextPingAt=' + this.j9_1.toString() + ', lastPingWaveAt=' + this.k9_1.toString() + ', lastCoinTickAt=' + this.l9_1.toString() + ', meetingPoint=' + this.m9_1 + ', players=' + this.n9_1 + ', deployedObjects=' + this.o9_1 + ', airdrops=' + this.p9_1 + ', meteors=' + this.q9_1 + ', tasks=' + this.r9_1 + ', flags=' + this.s9_1 + ', redScore=' + this.t9_1 + ', blueScore=' + this.u9_1 + ', cureZone=' + this.v9_1 + ', bombFuseEndsAt=' + this.w9_1.toString() + ', activeDisputes=' + this.x9_1 + ', chatMessages=' + this.y9_1 + ', quickPings=' + this.z9_1 + ', alerts=' + this.aa_1 + ', winnerTitle=' + this.ba_1 + ', winnerSubtitle=' + this.ca_1 + ', rolesRevealed=' + this.da_1 + ', sequence=' + this.ea_1.toString() + ')';
  };
  protoOf(MatchState).hashCode = function () {
    var result = getStringHashCode(this.m8_1);
    result = imul(result, 31) + this.n8_1.hashCode() | 0;
    result = imul(result, 31) + this.o8_1.hashCode() | 0;
    result = imul(result, 31) + this.p8_1.hashCode() | 0;
    result = imul(result, 31) + this.q8_1.hashCode() | 0;
    result = imul(result, 31) + this.r8_1.hashCode() | 0;
    result = imul(result, 31) + this.s8_1.hashCode() | 0;
    result = imul(result, 31) + this.t8_1 | 0;
    result = imul(result, 31) + this.u8_1.hashCode() | 0;
    result = imul(result, 31) + getNumberHashCode(this.v8_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.w8_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.x8_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.y8_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.z8_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.a9_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.b9_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.c9_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.d9_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.e9_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.f9_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.g9_1) | 0;
    result = imul(result, 31) + this.h9_1.hashCode() | 0;
    result = imul(result, 31) + this.i9_1.hashCode() | 0;
    result = imul(result, 31) + this.j9_1.hashCode() | 0;
    result = imul(result, 31) + this.k9_1.hashCode() | 0;
    result = imul(result, 31) + this.l9_1.hashCode() | 0;
    result = imul(result, 31) + (this.m9_1 == null ? 0 : this.m9_1.hashCode()) | 0;
    result = imul(result, 31) + hashCode(this.n9_1) | 0;
    result = imul(result, 31) + hashCode(this.o9_1) | 0;
    result = imul(result, 31) + hashCode(this.p9_1) | 0;
    result = imul(result, 31) + hashCode(this.q9_1) | 0;
    result = imul(result, 31) + hashCode(this.r9_1) | 0;
    result = imul(result, 31) + hashCode(this.s9_1) | 0;
    result = imul(result, 31) + this.t9_1 | 0;
    result = imul(result, 31) + this.u9_1 | 0;
    result = imul(result, 31) + this.v9_1.hashCode() | 0;
    result = imul(result, 31) + this.w9_1.hashCode() | 0;
    result = imul(result, 31) + hashCode(this.x9_1) | 0;
    result = imul(result, 31) + hashCode(this.y9_1) | 0;
    result = imul(result, 31) + hashCode(this.z9_1) | 0;
    result = imul(result, 31) + hashCode(this.aa_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.ba_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.ca_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.da_1) | 0;
    result = imul(result, 31) + this.ea_1.hashCode() | 0;
    return result;
  };
  protoOf(MatchState).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof MatchState))
      return false;
    var tmp0_other_with_cast = other instanceof MatchState ? other : THROW_CCE();
    if (!(this.m8_1 === tmp0_other_with_cast.m8_1))
      return false;
    if (!this.n8_1.equals(tmp0_other_with_cast.n8_1))
      return false;
    if (!this.o8_1.equals(tmp0_other_with_cast.o8_1))
      return false;
    if (!this.p8_1.equals(tmp0_other_with_cast.p8_1))
      return false;
    if (!this.q8_1.equals(tmp0_other_with_cast.q8_1))
      return false;
    if (!this.r8_1.equals(tmp0_other_with_cast.r8_1))
      return false;
    if (!this.s8_1.equals(tmp0_other_with_cast.s8_1))
      return false;
    if (!(this.t8_1 === tmp0_other_with_cast.t8_1))
      return false;
    if (!this.u8_1.equals(tmp0_other_with_cast.u8_1))
      return false;
    if (!equals(this.v8_1, tmp0_other_with_cast.v8_1))
      return false;
    if (!equals(this.w8_1, tmp0_other_with_cast.w8_1))
      return false;
    if (!equals(this.x8_1, tmp0_other_with_cast.x8_1))
      return false;
    if (!equals(this.y8_1, tmp0_other_with_cast.y8_1))
      return false;
    if (!equals(this.z8_1, tmp0_other_with_cast.z8_1))
      return false;
    if (!equals(this.a9_1, tmp0_other_with_cast.a9_1))
      return false;
    if (!equals(this.b9_1, tmp0_other_with_cast.b9_1))
      return false;
    if (!equals(this.c9_1, tmp0_other_with_cast.c9_1))
      return false;
    if (!equals(this.d9_1, tmp0_other_with_cast.d9_1))
      return false;
    if (!equals(this.e9_1, tmp0_other_with_cast.e9_1))
      return false;
    if (!equals(this.f9_1, tmp0_other_with_cast.f9_1))
      return false;
    if (!equals(this.g9_1, tmp0_other_with_cast.g9_1))
      return false;
    if (!this.h9_1.equals(tmp0_other_with_cast.h9_1))
      return false;
    if (!this.i9_1.equals(tmp0_other_with_cast.i9_1))
      return false;
    if (!this.j9_1.equals(tmp0_other_with_cast.j9_1))
      return false;
    if (!this.k9_1.equals(tmp0_other_with_cast.k9_1))
      return false;
    if (!this.l9_1.equals(tmp0_other_with_cast.l9_1))
      return false;
    if (!equals(this.m9_1, tmp0_other_with_cast.m9_1))
      return false;
    if (!equals(this.n9_1, tmp0_other_with_cast.n9_1))
      return false;
    if (!equals(this.o9_1, tmp0_other_with_cast.o9_1))
      return false;
    if (!equals(this.p9_1, tmp0_other_with_cast.p9_1))
      return false;
    if (!equals(this.q9_1, tmp0_other_with_cast.q9_1))
      return false;
    if (!equals(this.r9_1, tmp0_other_with_cast.r9_1))
      return false;
    if (!equals(this.s9_1, tmp0_other_with_cast.s9_1))
      return false;
    if (!(this.t9_1 === tmp0_other_with_cast.t9_1))
      return false;
    if (!(this.u9_1 === tmp0_other_with_cast.u9_1))
      return false;
    if (!this.v9_1.equals(tmp0_other_with_cast.v9_1))
      return false;
    if (!this.w9_1.equals(tmp0_other_with_cast.w9_1))
      return false;
    if (!equals(this.x9_1, tmp0_other_with_cast.x9_1))
      return false;
    if (!equals(this.y9_1, tmp0_other_with_cast.y9_1))
      return false;
    if (!equals(this.z9_1, tmp0_other_with_cast.z9_1))
      return false;
    if (!equals(this.aa_1, tmp0_other_with_cast.aa_1))
      return false;
    if (!(this.ba_1 === tmp0_other_with_cast.ba_1))
      return false;
    if (!(this.ca_1 === tmp0_other_with_cast.ca_1))
      return false;
    if (!(this.da_1 === tmp0_other_with_cast.da_1))
      return false;
    if (!this.ea_1.equals(tmp0_other_with_cast.ea_1))
      return false;
    return true;
  };
  function TrackSample(timestampOffsetMs, playerId, lat, lon, role, isAlive, isFrozen) {
    this.fm_1 = timestampOffsetMs;
    this.gm_1 = playerId;
    this.hm_1 = lat;
    this.im_1 = lon;
    this.jm_1 = role;
    this.km_1 = isAlive;
    this.lm_1 = isFrozen;
  }
  protoOf(TrackSample).toString = function () {
    return 'TrackSample(timestampOffsetMs=' + this.fm_1.toString() + ', playerId=' + this.gm_1 + ', lat=' + this.hm_1 + ', lon=' + this.im_1 + ', role=' + this.jm_1 + ', isAlive=' + this.km_1 + ', isFrozen=' + this.lm_1 + ')';
  };
  protoOf(TrackSample).hashCode = function () {
    var result = this.fm_1.hashCode();
    result = imul(result, 31) + getStringHashCode(this.gm_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.hm_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.im_1) | 0;
    result = imul(result, 31) + this.jm_1.hashCode() | 0;
    result = imul(result, 31) + getBooleanHashCode(this.km_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.lm_1) | 0;
    return result;
  };
  protoOf(TrackSample).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof TrackSample))
      return false;
    var tmp0_other_with_cast = other instanceof TrackSample ? other : THROW_CCE();
    if (!this.fm_1.equals(tmp0_other_with_cast.fm_1))
      return false;
    if (!(this.gm_1 === tmp0_other_with_cast.gm_1))
      return false;
    if (!equals(this.hm_1, tmp0_other_with_cast.hm_1))
      return false;
    if (!equals(this.im_1, tmp0_other_with_cast.im_1))
      return false;
    if (!this.jm_1.equals(tmp0_other_with_cast.jm_1))
      return false;
    if (!(this.km_1 === tmp0_other_with_cast.km_1))
      return false;
    if (!(this.lm_1 === tmp0_other_with_cast.lm_1))
      return false;
    return true;
  };
  function MatchEvent(timestampOffsetMs, kind, actorName, targetName, lat, lon, radiusMeters, description) {
    targetName = targetName === VOID ? null : targetName;
    radiusMeters = radiusMeters === VOID ? 0.0 : radiusMeters;
    this.mm_1 = timestampOffsetMs;
    this.nm_1 = kind;
    this.om_1 = actorName;
    this.pm_1 = targetName;
    this.qm_1 = lat;
    this.rm_1 = lon;
    this.sm_1 = radiusMeters;
    this.tm_1 = description;
  }
  protoOf(MatchEvent).toString = function () {
    return 'MatchEvent(timestampOffsetMs=' + this.mm_1.toString() + ', kind=' + this.nm_1 + ', actorName=' + this.om_1 + ', targetName=' + this.pm_1 + ', lat=' + this.qm_1 + ', lon=' + this.rm_1 + ', radiusMeters=' + this.sm_1 + ', description=' + this.tm_1 + ')';
  };
  protoOf(MatchEvent).hashCode = function () {
    var result = this.mm_1.hashCode();
    result = imul(result, 31) + getStringHashCode(this.nm_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.om_1) | 0;
    result = imul(result, 31) + (this.pm_1 == null ? 0 : getStringHashCode(this.pm_1)) | 0;
    result = imul(result, 31) + getNumberHashCode(this.qm_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.rm_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.sm_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.tm_1) | 0;
    return result;
  };
  protoOf(MatchEvent).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof MatchEvent))
      return false;
    var tmp0_other_with_cast = other instanceof MatchEvent ? other : THROW_CCE();
    if (!this.mm_1.equals(tmp0_other_with_cast.mm_1))
      return false;
    if (!(this.nm_1 === tmp0_other_with_cast.nm_1))
      return false;
    if (!(this.om_1 === tmp0_other_with_cast.om_1))
      return false;
    if (!(this.pm_1 == tmp0_other_with_cast.pm_1))
      return false;
    if (!equals(this.qm_1, tmp0_other_with_cast.qm_1))
      return false;
    if (!equals(this.rm_1, tmp0_other_with_cast.rm_1))
      return false;
    if (!equals(this.sm_1, tmp0_other_with_cast.sm_1))
      return false;
    if (!(this.tm_1 === tmp0_other_with_cast.tm_1))
      return false;
    return true;
  };
  function ZoneSnapshot(timestampOffsetMs, lat, lon, radiusMeters, stage, useCustomPolygon) {
    useCustomPolygon = useCustomPolygon === VOID ? false : useCustomPolygon;
    this.um_1 = timestampOffsetMs;
    this.vm_1 = lat;
    this.wm_1 = lon;
    this.xm_1 = radiusMeters;
    this.ym_1 = stage;
    this.zm_1 = useCustomPolygon;
  }
  protoOf(ZoneSnapshot).toString = function () {
    return 'ZoneSnapshot(timestampOffsetMs=' + this.um_1.toString() + ', lat=' + this.vm_1 + ', lon=' + this.wm_1 + ', radiusMeters=' + this.xm_1 + ', stage=' + this.ym_1 + ', useCustomPolygon=' + this.zm_1 + ')';
  };
  protoOf(ZoneSnapshot).hashCode = function () {
    var result = this.um_1.hashCode();
    result = imul(result, 31) + getNumberHashCode(this.vm_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.wm_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.xm_1) | 0;
    result = imul(result, 31) + this.ym_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.zm_1) | 0;
    return result;
  };
  protoOf(ZoneSnapshot).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ZoneSnapshot))
      return false;
    var tmp0_other_with_cast = other instanceof ZoneSnapshot ? other : THROW_CCE();
    if (!this.um_1.equals(tmp0_other_with_cast.um_1))
      return false;
    if (!equals(this.vm_1, tmp0_other_with_cast.vm_1))
      return false;
    if (!equals(this.wm_1, tmp0_other_with_cast.wm_1))
      return false;
    if (!equals(this.xm_1, tmp0_other_with_cast.xm_1))
      return false;
    if (!(this.ym_1 === tmp0_other_with_cast.ym_1))
      return false;
    if (!(this.zm_1 === tmp0_other_with_cast.zm_1))
      return false;
    return true;
  };
  function MatchRecord(matchId, zoneCode, mode, playedAt, durationMs, centerLat, centerLon, initialRadiusMeters, zoneShape, customAreaPoints, winnerTitle, winnerSubtitle, mvpSummary, players, samples, events, zoneHistory) {
    zoneShape = zoneShape === VOID ? ZoneShape_CIRCLE_getInstance() : zoneShape;
    customAreaPoints = customAreaPoints === VOID ? emptyList() : customAreaPoints;
    this.an_1 = matchId;
    this.bn_1 = zoneCode;
    this.cn_1 = mode;
    this.dn_1 = playedAt;
    this.en_1 = durationMs;
    this.fn_1 = centerLat;
    this.gn_1 = centerLon;
    this.hn_1 = initialRadiusMeters;
    this.in_1 = zoneShape;
    this.jn_1 = customAreaPoints;
    this.kn_1 = winnerTitle;
    this.ln_1 = winnerSubtitle;
    this.mn_1 = mvpSummary;
    this.nn_1 = players;
    this.on_1 = samples;
    this.pn_1 = events;
    this.qn_1 = zoneHistory;
  }
  protoOf(MatchRecord).toString = function () {
    return 'MatchRecord(matchId=' + this.an_1 + ', zoneCode=' + this.bn_1 + ', mode=' + this.cn_1 + ', playedAt=' + this.dn_1.toString() + ', durationMs=' + this.en_1.toString() + ', centerLat=' + this.fn_1 + ', centerLon=' + this.gn_1 + ', initialRadiusMeters=' + this.hn_1 + ', zoneShape=' + this.in_1 + ', customAreaPoints=' + this.jn_1 + ', winnerTitle=' + this.kn_1 + ', winnerSubtitle=' + this.ln_1 + ', mvpSummary=' + this.mn_1 + ', players=' + this.nn_1 + ', samples=' + this.on_1 + ', events=' + this.pn_1 + ', zoneHistory=' + this.qn_1 + ')';
  };
  protoOf(MatchRecord).hashCode = function () {
    var result = getStringHashCode(this.an_1);
    result = imul(result, 31) + getStringHashCode(this.bn_1) | 0;
    result = imul(result, 31) + this.cn_1.hashCode() | 0;
    result = imul(result, 31) + this.dn_1.hashCode() | 0;
    result = imul(result, 31) + this.en_1.hashCode() | 0;
    result = imul(result, 31) + getNumberHashCode(this.fn_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.gn_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.hn_1) | 0;
    result = imul(result, 31) + this.in_1.hashCode() | 0;
    result = imul(result, 31) + hashCode(this.jn_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.kn_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.ln_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.mn_1) | 0;
    result = imul(result, 31) + hashCode(this.nn_1) | 0;
    result = imul(result, 31) + hashCode(this.on_1) | 0;
    result = imul(result, 31) + hashCode(this.pn_1) | 0;
    result = imul(result, 31) + hashCode(this.qn_1) | 0;
    return result;
  };
  protoOf(MatchRecord).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof MatchRecord))
      return false;
    var tmp0_other_with_cast = other instanceof MatchRecord ? other : THROW_CCE();
    if (!(this.an_1 === tmp0_other_with_cast.an_1))
      return false;
    if (!(this.bn_1 === tmp0_other_with_cast.bn_1))
      return false;
    if (!this.cn_1.equals(tmp0_other_with_cast.cn_1))
      return false;
    if (!this.dn_1.equals(tmp0_other_with_cast.dn_1))
      return false;
    if (!this.en_1.equals(tmp0_other_with_cast.en_1))
      return false;
    if (!equals(this.fn_1, tmp0_other_with_cast.fn_1))
      return false;
    if (!equals(this.gn_1, tmp0_other_with_cast.gn_1))
      return false;
    if (!equals(this.hn_1, tmp0_other_with_cast.hn_1))
      return false;
    if (!this.in_1.equals(tmp0_other_with_cast.in_1))
      return false;
    if (!equals(this.jn_1, tmp0_other_with_cast.jn_1))
      return false;
    if (!(this.kn_1 === tmp0_other_with_cast.kn_1))
      return false;
    if (!(this.ln_1 === tmp0_other_with_cast.ln_1))
      return false;
    if (!(this.mn_1 === tmp0_other_with_cast.mn_1))
      return false;
    if (!equals(this.nn_1, tmp0_other_with_cast.nn_1))
      return false;
    if (!equals(this.on_1, tmp0_other_with_cast.on_1))
      return false;
    if (!equals(this.pn_1, tmp0_other_with_cast.pn_1))
      return false;
    if (!equals(this.qn_1, tmp0_other_with_cast.qn_1))
      return false;
    return true;
  };
  function PlayerIntent(intentId, playerId, playerName, avatarColor, tagPin, type, lat, lon, bearing, targetId, pinEntered, itemType, roleChoice, boolFlag, text, timestamp) {
    intentId = intentId === VOID ? take(Companion_instance_1.jj().toString(), 10) : intentId;
    avatarColor = avatarColor === VOID ? new Long(-16718475, 0) : avatarColor;
    tagPin = tagPin === VOID ? '1234' : tagPin;
    lat = lat === VOID ? 0.0 : lat;
    lon = lon === VOID ? 0.0 : lon;
    bearing = bearing === VOID ? 0.0 : bearing;
    targetId = targetId === VOID ? null : targetId;
    pinEntered = pinEntered === VOID ? null : pinEntered;
    itemType = itemType === VOID ? null : itemType;
    roleChoice = roleChoice === VOID ? null : roleChoice;
    boolFlag = boolFlag === VOID ? false : boolFlag;
    text = text === VOID ? '' : text;
    timestamp = timestamp === VOID ? nowMs() : timestamp;
    this.th_1 = intentId;
    this.uh_1 = playerId;
    this.vh_1 = playerName;
    this.wh_1 = avatarColor;
    this.xh_1 = tagPin;
    this.yh_1 = type;
    this.zh_1 = lat;
    this.ai_1 = lon;
    this.bi_1 = bearing;
    this.ci_1 = targetId;
    this.di_1 = pinEntered;
    this.ei_1 = itemType;
    this.fi_1 = roleChoice;
    this.gi_1 = boolFlag;
    this.hi_1 = text;
    this.ii_1 = timestamp;
  }
  protoOf(PlayerIntent).toString = function () {
    return 'PlayerIntent(intentId=' + this.th_1 + ', playerId=' + this.uh_1 + ', playerName=' + this.vh_1 + ', avatarColor=' + this.wh_1.toString() + ', tagPin=' + this.xh_1 + ', type=' + this.yh_1 + ', lat=' + this.zh_1 + ', lon=' + this.ai_1 + ', bearing=' + this.bi_1 + ', targetId=' + this.ci_1 + ', pinEntered=' + this.di_1 + ', itemType=' + this.ei_1 + ', roleChoice=' + this.fi_1 + ', boolFlag=' + this.gi_1 + ', text=' + this.hi_1 + ', timestamp=' + this.ii_1.toString() + ')';
  };
  protoOf(PlayerIntent).hashCode = function () {
    var result = getStringHashCode(this.th_1);
    result = imul(result, 31) + getStringHashCode(this.uh_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.vh_1) | 0;
    result = imul(result, 31) + this.wh_1.hashCode() | 0;
    result = imul(result, 31) + getStringHashCode(this.xh_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.yh_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.zh_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.ai_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.bi_1) | 0;
    result = imul(result, 31) + (this.ci_1 == null ? 0 : getStringHashCode(this.ci_1)) | 0;
    result = imul(result, 31) + (this.di_1 == null ? 0 : getStringHashCode(this.di_1)) | 0;
    result = imul(result, 31) + (this.ei_1 == null ? 0 : this.ei_1.hashCode()) | 0;
    result = imul(result, 31) + (this.fi_1 == null ? 0 : this.fi_1.hashCode()) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.gi_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.hi_1) | 0;
    result = imul(result, 31) + this.ii_1.hashCode() | 0;
    return result;
  };
  protoOf(PlayerIntent).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof PlayerIntent))
      return false;
    var tmp0_other_with_cast = other instanceof PlayerIntent ? other : THROW_CCE();
    if (!(this.th_1 === tmp0_other_with_cast.th_1))
      return false;
    if (!(this.uh_1 === tmp0_other_with_cast.uh_1))
      return false;
    if (!(this.vh_1 === tmp0_other_with_cast.vh_1))
      return false;
    if (!this.wh_1.equals(tmp0_other_with_cast.wh_1))
      return false;
    if (!(this.xh_1 === tmp0_other_with_cast.xh_1))
      return false;
    if (!(this.yh_1 === tmp0_other_with_cast.yh_1))
      return false;
    if (!equals(this.zh_1, tmp0_other_with_cast.zh_1))
      return false;
    if (!equals(this.ai_1, tmp0_other_with_cast.ai_1))
      return false;
    if (!equals(this.bi_1, tmp0_other_with_cast.bi_1))
      return false;
    if (!(this.ci_1 == tmp0_other_with_cast.ci_1))
      return false;
    if (!(this.di_1 == tmp0_other_with_cast.di_1))
      return false;
    if (!equals(this.ei_1, tmp0_other_with_cast.ei_1))
      return false;
    if (!equals(this.fi_1, tmp0_other_with_cast.fi_1))
      return false;
    if (!(this.gi_1 === tmp0_other_with_cast.gi_1))
      return false;
    if (!(this.hi_1 === tmp0_other_with_cast.hi_1))
      return false;
    if (!this.ii_1.equals(tmp0_other_with_cast.ii_1))
      return false;
    return true;
  };
  function GameMode_HIDE_AND_SEEK_getInstance() {
    GameMode_initEntries();
    return GameMode_HIDE_AND_SEEK_instance;
  }
  function GameMode_STATIC_ARENA_getInstance() {
    GameMode_initEntries();
    return GameMode_STATIC_ARENA_instance;
  }
  function GameMode_ZOMBIE_INFECTION_getInstance() {
    GameMode_initEntries();
    return GameMode_ZOMBIE_INFECTION_instance;
  }
  function GameMode_CAPTURE_THE_FLAG_getInstance() {
    GameMode_initEntries();
    return GameMode_CAPTURE_THE_FLAG_instance;
  }
  function GameMode_ASSASSIN_getInstance() {
    GameMode_initEntries();
    return GameMode_ASSASSIN_instance;
  }
  function GameMode_FREEZE_TAG_getInstance() {
    GameMode_initEntries();
    return GameMode_FREEZE_TAG_instance;
  }
  function GameMode_BOMB_TAG_getInstance() {
    GameMode_initEntries();
    return GameMode_BOMB_TAG_instance;
  }
  function GameMode_MR_X_HUNT_getInstance() {
    GameMode_initEntries();
    return GameMode_MR_X_HUNT_instance;
  }
  function GameMode_SARDINES_getInstance() {
    GameMode_initEntries();
    return GameMode_SARDINES_instance;
  }
  function GameMode_MURDER_MYSTERY_getInstance() {
    GameMode_initEntries();
    return GameMode_MURDER_MYSTERY_instance;
  }
  function GameMode_METEOR_ESCAPE_getInstance() {
    GameMode_initEntries();
    return GameMode_METEOR_ESCAPE_instance;
  }
  function PlayerRole_HIDER_getInstance() {
    PlayerRole_initEntries();
    return PlayerRole_HIDER_instance;
  }
  function PlayerRole_SEEKER_getInstance() {
    PlayerRole_initEntries();
    return PlayerRole_SEEKER_instance;
  }
  function PlayerRole_PATIENT_ZERO_getInstance() {
    PlayerRole_initEntries();
    return PlayerRole_PATIENT_ZERO_instance;
  }
  function PlayerRole_ZOMBIE_getInstance() {
    PlayerRole_initEntries();
    return PlayerRole_ZOMBIE_instance;
  }
  function PlayerRole_SURVIVOR_getInstance() {
    PlayerRole_initEntries();
    return PlayerRole_SURVIVOR_instance;
  }
  function PlayerRole_RED_TEAM_getInstance() {
    PlayerRole_initEntries();
    return PlayerRole_RED_TEAM_instance;
  }
  function PlayerRole_BLUE_TEAM_getInstance() {
    PlayerRole_initEntries();
    return PlayerRole_BLUE_TEAM_instance;
  }
  function PlayerRole_ASSASSIN_getInstance() {
    PlayerRole_initEntries();
    return PlayerRole_ASSASSIN_instance;
  }
  function PlayerRole_FROZEN_getInstance() {
    PlayerRole_initEntries();
    return PlayerRole_FROZEN_instance;
  }
  function PlayerRole_BOMB_CARRIER_getInstance() {
    PlayerRole_initEntries();
    return PlayerRole_BOMB_CARRIER_instance;
  }
  function PlayerRole_MR_X_getInstance() {
    PlayerRole_initEntries();
    return PlayerRole_MR_X_instance;
  }
  function PlayerRole_DETECTIVE_getInstance() {
    PlayerRole_initEntries();
    return PlayerRole_DETECTIVE_instance;
  }
  function PlayerRole_MURDERER_getInstance() {
    PlayerRole_initEntries();
    return PlayerRole_MURDERER_instance;
  }
  function PlayerRole_SHERIFF_getInstance() {
    PlayerRole_initEntries();
    return PlayerRole_SHERIFF_instance;
  }
  function PlayerRole_INNOCENT_getInstance() {
    PlayerRole_initEntries();
    return PlayerRole_INNOCENT_instance;
  }
  function PlayerRole_SARDINE_HIDER_getInstance() {
    PlayerRole_initEntries();
    return PlayerRole_SARDINE_HIDER_instance;
  }
  function PlayerRole_SARDINE_FOUND_getInstance() {
    PlayerRole_initEntries();
    return PlayerRole_SARDINE_FOUND_instance;
  }
  function PlayerRole_ELIMINATED_getInstance() {
    PlayerRole_initEntries();
    return PlayerRole_ELIMINATED_instance;
  }
  function PlayerRole_SPECTATOR_getInstance() {
    PlayerRole_initEntries();
    return PlayerRole_SPECTATOR_instance;
  }
  function ItemSide_SEEKER_getInstance() {
    ItemSide_initEntries();
    return ItemSide_SEEKER_instance;
  }
  function ItemSide_HIDER_getInstance() {
    ItemSide_initEntries();
    return ItemSide_HIDER_instance;
  }
  function TacticalItemType_PING_getInstance() {
    TacticalItemType_initEntries();
    return TacticalItemType_PING_instance;
  }
  function TacticalItemType_SCANNER_getInstance() {
    TacticalItemType_initEntries();
    return TacticalItemType_SCANNER_instance;
  }
  function TacticalItemType_PROXIMITY_ALARM_getInstance() {
    TacticalItemType_initEntries();
    return TacticalItemType_PROXIMITY_ALARM_instance;
  }
  function TacticalItemType_GHOST_MODE_getInstance() {
    TacticalItemType_initEntries();
    return TacticalItemType_GHOST_MODE_instance;
  }
  function TacticalItemType_ZONE_MOVER_getInstance() {
    TacticalItemType_initEntries();
    return TacticalItemType_ZONE_MOVER_instance;
  }
  function TacticalItemType_TRACKER_getInstance() {
    TacticalItemType_initEntries();
    return TacticalItemType_TRACKER_instance;
  }
  function TacticalItemType_REVEAL_getInstance() {
    TacticalItemType_initEntries();
    return TacticalItemType_REVEAL_instance;
  }
  function TacticalItemType_NUKE_getInstance() {
    TacticalItemType_initEntries();
    return TacticalItemType_NUKE_instance;
  }
  function TacticalItemType_SMOKE_BOMB_getInstance() {
    TacticalItemType_initEntries();
    return TacticalItemType_SMOKE_BOMB_instance;
  }
  function TacticalItemType_SIXTH_SENSE_getInstance() {
    TacticalItemType_initEntries();
    return TacticalItemType_SIXTH_SENSE_instance;
  }
  function TacticalItemType_ZONE_SHIELD_getInstance() {
    TacticalItemType_initEntries();
    return TacticalItemType_ZONE_SHIELD_instance;
  }
  function TacticalItemType_DECOY_getInstance() {
    TacticalItemType_initEntries();
    return TacticalItemType_DECOY_instance;
  }
  function TacticalItemType_GUT_FEELING_getInstance() {
    TacticalItemType_initEntries();
    return TacticalItemType_GUT_FEELING_instance;
  }
  function TacticalItemType_CAMOUFLAGE_getInstance() {
    TacticalItemType_initEntries();
    return TacticalItemType_CAMOUFLAGE_instance;
  }
  function TacticalItemType_FREEZE_getInstance() {
    TacticalItemType_initEntries();
    return TacticalItemType_FREEZE_instance;
  }
  function TacticalItemType_UNDERCOVER_getInstance() {
    TacticalItemType_initEntries();
    return TacticalItemType_UNDERCOVER_instance;
  }
  function TaggingMethod_DISTANCE_getInstance() {
    TaggingMethod_initEntries();
    return TaggingMethod_DISTANCE_instance;
  }
  function TaggingMethod_PIN_getInstance() {
    TaggingMethod_initEntries();
    return TaggingMethod_PIN_instance;
  }
  function TaggingMethod_AUTO_getInstance() {
    TaggingMethod_initEntries();
    return TaggingMethod_AUTO_instance;
  }
  function CreditsMode_REFILL_getInstance() {
    CreditsMode_initEntries();
    return CreditsMode_REFILL_instance;
  }
  function CreditsMode_FIXED_getInstance() {
    CreditsMode_initEntries();
    return CreditsMode_FIXED_instance;
  }
  function ZoneShape_CIRCLE_getInstance() {
    ZoneShape_initEntries();
    return ZoneShape_CIRCLE_instance;
  }
  function ZoneShape_CUSTOM_AREA_getInstance() {
    ZoneShape_initEntries();
    return ZoneShape_CUSTOM_AREA_instance;
  }
  function ZoneShiftMode_RANDOM_getInstance() {
    ZoneShiftMode_initEntries();
    return ZoneShiftMode_RANDOM_instance;
  }
  function PingTargetFilter_PING_ALL_getInstance() {
    PingTargetFilter_initEntries();
    return PingTargetFilter_PING_ALL_instance;
  }
  function PingTargetFilter_ONLY_HIDERS_getInstance() {
    PingTargetFilter_initEntries();
    return PingTargetFilter_ONLY_HIDERS_instance;
  }
  function TransportMode_SOLO_BOTS_getInstance() {
    TransportMode_initEntries();
    return TransportMode_SOLO_BOTS_instance;
  }
  function MatchPhase_LOBBY_getInstance() {
    MatchPhase_initEntries();
    return MatchPhase_LOBBY_instance;
  }
  function MatchPhase_HIDING_getInstance() {
    MatchPhase_initEntries();
    return MatchPhase_HIDING_instance;
  }
  function MatchPhase_ACTIVE_getInstance() {
    MatchPhase_initEntries();
    return MatchPhase_ACTIVE_instance;
  }
  function MatchPhase_ENDED_getInstance() {
    MatchPhase_initEntries();
    return MatchPhase_ENDED_instance;
  }
  function GeoMath() {
    this.xe_1 = 6371000.0;
  }
  protoOf(GeoMath).ye = function (lat1, lon1, lat2, lon2) {
    var dLat = JMath_instance.rn(lat2 - lat1);
    var dLon = JMath_instance.rn(lon2 - lon1);
    // Inline function 'kotlin.math.pow' call
    // Inline function 'kotlin.math.sin' call
    var x = dLat / 2;
    var this_0 = Math.sin(x);
    var tmp = Math.pow(this_0, 2.0);
    // Inline function 'kotlin.math.cos' call
    var x_0 = JMath_instance.rn(lat1);
    var tmp_0 = Math.cos(x_0);
    // Inline function 'kotlin.math.cos' call
    var x_1 = JMath_instance.rn(lat2);
    var tmp_1 = tmp_0 * Math.cos(x_1);
    // Inline function 'kotlin.math.pow' call
    // Inline function 'kotlin.math.sin' call
    var x_2 = dLon / 2;
    var this_1 = Math.sin(x_2);
    var a = tmp + tmp_1 * Math.pow(this_1, 2.0);
    // Inline function 'kotlin.math.atan2' call
    // Inline function 'kotlin.math.sqrt' call
    var y = Math.sqrt(a);
    // Inline function 'kotlin.math.sqrt' call
    var x_3 = 1 - a;
    var x_4 = Math.sqrt(x_3);
    var c = 2 * Math.atan2(y, x_4);
    return 6371000.0 * c;
  };
  protoOf(GeoMath).ze = function (lat1, lon1, lat2, lon2) {
    var phi1 = JMath_instance.rn(lat1);
    var phi2 = JMath_instance.rn(lat2);
    var dLambda = JMath_instance.rn(lon2 - lon1);
    // Inline function 'kotlin.math.sin' call
    var tmp = Math.sin(dLambda);
    // Inline function 'kotlin.math.cos' call
    var y = tmp * Math.cos(phi2);
    // Inline function 'kotlin.math.cos' call
    var tmp_0 = Math.cos(phi1);
    // Inline function 'kotlin.math.sin' call
    var tmp_1 = tmp_0 * Math.sin(phi2);
    // Inline function 'kotlin.math.sin' call
    var tmp_2 = Math.sin(phi1);
    // Inline function 'kotlin.math.cos' call
    var tmp_3 = tmp_2 * Math.cos(phi2);
    // Inline function 'kotlin.math.cos' call
    var x = tmp_1 - tmp_3 * Math.cos(dLambda);
    var tmp_4 = JMath_instance;
    // Inline function 'kotlin.math.atan2' call
    var tmp$ret$7 = Math.atan2(y, x);
    return (tmp_4.sn(tmp$ret$7) + 360.0) % 360.0;
  };
  protoOf(GeoMath).af = function (lat, lon, bearingDeg, distanceMeters) {
    var angularDistance = distanceMeters / 6371000.0;
    var bearingRad = JMath_instance.rn(bearingDeg);
    var latRad = JMath_instance.rn(lat);
    var lonRad = JMath_instance.rn(lon);
    // Inline function 'kotlin.math.asin' call
    // Inline function 'kotlin.math.sin' call
    var tmp = Math.sin(latRad);
    // Inline function 'kotlin.math.cos' call
    var tmp_0 = tmp * Math.cos(angularDistance);
    // Inline function 'kotlin.math.cos' call
    var tmp_1 = Math.cos(latRad);
    // Inline function 'kotlin.math.sin' call
    var tmp_2 = tmp_1 * Math.sin(angularDistance);
    // Inline function 'kotlin.math.cos' call
    var x = tmp_0 + tmp_2 * Math.cos(bearingRad);
    var newLat = Math.asin(x);
    // Inline function 'kotlin.math.atan2' call
    // Inline function 'kotlin.math.sin' call
    var tmp_3 = Math.sin(bearingRad);
    // Inline function 'kotlin.math.sin' call
    var tmp_4 = tmp_3 * Math.sin(angularDistance);
    // Inline function 'kotlin.math.cos' call
    var y = tmp_4 * Math.cos(latRad);
    // Inline function 'kotlin.math.cos' call
    var tmp_5 = Math.cos(angularDistance);
    // Inline function 'kotlin.math.sin' call
    var tmp_6 = Math.sin(latRad);
    // Inline function 'kotlin.math.sin' call
    var x_0 = tmp_5 - tmp_6 * Math.sin(newLat);
    var newLon = lonRad + Math.atan2(y, x_0);
    return new LatLon(JMath_instance.sn(newLat), JMath_instance.sn(newLon));
  };
  protoOf(GeoMath).ch = function (trueLat, trueLon, radiusMeters) {
    var maxOffset = radiusMeters * 0.65;
    var offsetDist = Default_getInstance().o7(radiusMeters * 0.12, coerceAtLeast(maxOffset, 5.0));
    var angle = Default_getInstance().o7(0.0, 360.0);
    return this.af(trueLat, trueLon, angle, offsetDist);
  };
  protoOf(GeoMath).ig = function (centerLat, centerLon, maxRadiusMeters) {
    // Inline function 'kotlin.math.sqrt' call
    var x = Default_getInstance().n7();
    var dist = Math.sqrt(x) * maxRadiusMeters;
    var angle = Default_getInstance().o7(0.0, 360.0);
    return this.af(centerLat, centerLon, angle, dist);
  };
  protoOf(GeoMath).bh = function (fromLat, fromLon, toLat, toLon, stepMeters) {
    var dist = this.ye(fromLat, fromLon, toLat, toLon);
    if (dist <= stepMeters ? true : dist < 0.5)
      return new LatLon(toLat, toLon);
    var bearing = this.ze(fromLat, fromLon, toLat, toLon);
    return this.af(fromLat, fromLon, bearing, stepMeters);
  };
  protoOf(GeoMath).lf = function (lat, lon, polygon) {
    if (polygon.s() < 3)
      return true;
    var inside = false;
    var j = get_lastIndex(polygon);
    var inductionVariable = 0;
    var last = polygon.s() - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var yi = polygon.z(i).jf_1;
        var xi = polygon.z(i).kf_1;
        var yj = polygon.z(j).jf_1;
        var xj = polygon.z(j).kf_1;
        var tmp;
        if (!(yi > lat === yj > lat)) {
          var tmp_0 = (xj - xi) * (lat - yi);
          // Inline function 'kotlin.takeIf' call
          var this_0 = yj - yi;
          // Inline function 'kotlin.contracts.contract' call
          var tmp_1;
          // Inline function 'com.seekzone.app.util.GeoMath.isPointInPolygon.<anonymous>' call
          // Inline function 'kotlin.math.abs' call
          if (Math.abs(this_0) > 1.0E-12) {
            tmp_1 = this_0;
          } else {
            tmp_1 = null;
          }
          var tmp1_elvis_lhs = tmp_1;
          tmp = lon < tmp_0 / (tmp1_elvis_lhs == null ? 1.0E-12 : tmp1_elvis_lhs) + xi;
        } else {
          tmp = false;
        }
        var intersect = tmp;
        if (intersect)
          inside = !inside;
        j = i;
      }
       while (inductionVariable <= last);
    return inside;
  };
  protoOf(GeoMath).tn = function (lat, lon, a, b) {
    // Inline function 'kotlin.math.cos' call
    var x = JMath_instance.rn(lat);
    var tmp$ret$0 = Math.cos(x);
    var cosLat = coerceAtLeast(tmp$ret$0, 1.0E-6);
    var px = 0.0;
    var py = 0.0;
    var ax = (a.kf_1 - lon) * 111320.0 * cosLat;
    var ay = (a.jf_1 - lat) * 110540.0;
    var bx = (b.kf_1 - lon) * 111320.0 * cosLat;
    var by = (b.jf_1 - lat) * 110540.0;
    var dx = bx - ax;
    var dy = by - ay;
    var lenSq = dx * dx + dy * dy;
    if (lenSq < 1.0E-6) {
      // Inline function 'kotlin.math.hypot' call
      var x_0 = px - ax;
      var y = py - ay;
      return hypot(x_0, y);
    }
    var t = coerceIn_1(((px - ax) * dx + (py - ay) * dy) / lenSq, 0.0, 1.0);
    var projX = ax + t * dx;
    var projY = ay + t * dy;
    // Inline function 'kotlin.math.hypot' call
    var x_1 = px - projX;
    var y_0 = py - projY;
    return hypot(x_1, y_0);
  };
  protoOf(GeoMath).un = function (lat, lon, polygon) {
    if (polygon.s() < 2)
      return 0.0;
    var minDist = 1.7976931348623157E308;
    var inductionVariable = 0;
    var last = polygon.s() - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = polygon.z(i);
        var b = polygon.z((i + 1 | 0) % polygon.s() | 0);
        var d = this.tn(lat, lon, a, b);
        if (d < minDist)
          minDist = d;
      }
       while (inductionVariable <= last);
    var tmp;
    var tmp_0 = minDist;
    if (tmp_0 === 1.7976931348623157E308) {
      tmp = 0.0;
    } else {
      tmp = minDist;
    }
    return tmp;
  };
  protoOf(GeoMath).bj = function (polygon) {
    if (polygon.v())
      return to(new LatLon(0.0, 0.0), 100.0);
    if (polygon.s() < 3)
      return to(first(polygon), 100.0);
    // Inline function 'kotlin.collections.minOf' call
    var iterator = polygon.n();
    if (!iterator.o())
      throw NoSuchElementException_init_$Create$();
    // Inline function 'com.seekzone.app.util.GeoMath.findPolygonInteriorCenter.<anonymous>' call
    var minValue = iterator.p().jf_1;
    while (iterator.o()) {
      // Inline function 'com.seekzone.app.util.GeoMath.findPolygonInteriorCenter.<anonymous>' call
      var v = iterator.p().jf_1;
      // Inline function 'kotlin.comparisons.minOf' call
      var a = minValue;
      minValue = Math.min(a, v);
    }
    var minLat = minValue;
    // Inline function 'kotlin.collections.maxOf' call
    var iterator_0 = polygon.n();
    if (!iterator_0.o())
      throw NoSuchElementException_init_$Create$();
    // Inline function 'com.seekzone.app.util.GeoMath.findPolygonInteriorCenter.<anonymous>' call
    var maxValue = iterator_0.p().jf_1;
    while (iterator_0.o()) {
      // Inline function 'com.seekzone.app.util.GeoMath.findPolygonInteriorCenter.<anonymous>' call
      var v_0 = iterator_0.p().jf_1;
      // Inline function 'kotlin.comparisons.maxOf' call
      var a_0 = maxValue;
      maxValue = Math.max(a_0, v_0);
    }
    var maxLat = maxValue;
    // Inline function 'kotlin.collections.minOf' call
    var iterator_1 = polygon.n();
    if (!iterator_1.o())
      throw NoSuchElementException_init_$Create$();
    // Inline function 'com.seekzone.app.util.GeoMath.findPolygonInteriorCenter.<anonymous>' call
    var minValue_0 = iterator_1.p().kf_1;
    while (iterator_1.o()) {
      // Inline function 'com.seekzone.app.util.GeoMath.findPolygonInteriorCenter.<anonymous>' call
      var v_1 = iterator_1.p().kf_1;
      // Inline function 'kotlin.comparisons.minOf' call
      var a_1 = minValue_0;
      minValue_0 = Math.min(a_1, v_1);
    }
    var minLon = minValue_0;
    // Inline function 'kotlin.collections.maxOf' call
    var iterator_2 = polygon.n();
    if (!iterator_2.o())
      throw NoSuchElementException_init_$Create$();
    // Inline function 'com.seekzone.app.util.GeoMath.findPolygonInteriorCenter.<anonymous>' call
    var maxValue_0 = iterator_2.p().kf_1;
    while (iterator_2.o()) {
      // Inline function 'com.seekzone.app.util.GeoMath.findPolygonInteriorCenter.<anonymous>' call
      var v_2 = iterator_2.p().kf_1;
      // Inline function 'kotlin.comparisons.maxOf' call
      var a_2 = maxValue_0;
      maxValue_0 = Math.max(a_2, v_2);
    }
    var maxLon = maxValue_0;
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0.0;
    var tmp0_iterator = polygon.n();
    while (tmp0_iterator.o()) {
      var element = tmp0_iterator.p();
      var tmp = sum;
      // Inline function 'com.seekzone.app.util.GeoMath.findPolygonInteriorCenter.<anonymous>' call
      sum = tmp + element.jf_1;
    }
    var avgLat = sum / polygon.s();
    // Inline function 'kotlin.collections.sumOf' call
    var sum_0 = 0.0;
    var tmp0_iterator_0 = polygon.n();
    while (tmp0_iterator_0.o()) {
      var element_0 = tmp0_iterator_0.p();
      var tmp_0 = sum_0;
      // Inline function 'com.seekzone.app.util.GeoMath.findPolygonInteriorCenter.<anonymous>' call
      sum_0 = tmp_0 + element_0.kf_1;
    }
    var avgLon = sum_0 / polygon.s();
    var bestPt = new LatLon(avgLat, avgLon);
    var tmp_1;
    if (this.lf(avgLat, avgLon, polygon)) {
      tmp_1 = this.un(avgLat, avgLon, polygon);
    } else {
      tmp_1 = -this.un(avgLat, avgLon, polygon);
    }
    var bestDist = tmp_1;
    var steps = 16;
    var latSpan = coerceAtLeast(maxLat - minLat, 1.0E-6);
    var lonSpan = coerceAtLeast(maxLon - minLon, 1.0E-6);
    var inductionVariable = 0;
    if (inductionVariable <= steps)
      do {
        var r = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var lat = minLat + latSpan * (r / steps);
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= steps)
          do {
            var c = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var lon = minLon + lonSpan * (c / steps);
            if (this.lf(lat, lon, polygon)) {
              var clearance = this.un(lat, lon, polygon);
              if (clearance > bestDist) {
                bestDist = clearance;
                bestPt = new LatLon(lat, lon);
              }
            }
          }
           while (!(c === steps));
      }
       while (!(r === steps));
    var fineLatSpan = latSpan / 6.0;
    var fineLonSpan = lonSpan / 6.0;
    var basePt = bestPt;
    var inductionVariable_1 = -4;
    if (inductionVariable_1 <= 4)
      do {
        var r_0 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var lat_0 = basePt.jf_1 + fineLatSpan * (r_0 / 4.0);
        var inductionVariable_2 = -4;
        if (inductionVariable_2 <= 4)
          do {
            var c_0 = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            var lon_0 = basePt.kf_1 + fineLonSpan * (c_0 / 4.0);
            if (this.lf(lat_0, lon_0, polygon)) {
              var clearance_0 = this.un(lat_0, lon_0, polygon);
              if (clearance_0 > bestDist) {
                bestDist = clearance_0;
                bestPt = new LatLon(lat_0, lon_0);
              }
            }
          }
           while (inductionVariable_2 <= 4);
      }
       while (inductionVariable_1 <= 4);
    return to(bestPt, coerceAtLeast(bestDist, 25.0));
  };
  protoOf(GeoMath).cj = function (polygon, fallbackCenter) {
    if (polygon.s() < 3)
      return fallbackCenter;
    // Inline function 'kotlin.collections.minOf' call
    var iterator = polygon.n();
    if (!iterator.o())
      throw NoSuchElementException_init_$Create$();
    // Inline function 'com.seekzone.app.util.GeoMath.randomPointInPolygon.<anonymous>' call
    var minValue = iterator.p().jf_1;
    while (iterator.o()) {
      // Inline function 'com.seekzone.app.util.GeoMath.randomPointInPolygon.<anonymous>' call
      var v = iterator.p().jf_1;
      // Inline function 'kotlin.comparisons.minOf' call
      var a = minValue;
      minValue = Math.min(a, v);
    }
    var minLat = minValue;
    // Inline function 'kotlin.collections.maxOf' call
    var iterator_0 = polygon.n();
    if (!iterator_0.o())
      throw NoSuchElementException_init_$Create$();
    // Inline function 'com.seekzone.app.util.GeoMath.randomPointInPolygon.<anonymous>' call
    var maxValue = iterator_0.p().jf_1;
    while (iterator_0.o()) {
      // Inline function 'com.seekzone.app.util.GeoMath.randomPointInPolygon.<anonymous>' call
      var v_0 = iterator_0.p().jf_1;
      // Inline function 'kotlin.comparisons.maxOf' call
      var a_0 = maxValue;
      maxValue = Math.max(a_0, v_0);
    }
    var maxLat = maxValue;
    // Inline function 'kotlin.collections.minOf' call
    var iterator_1 = polygon.n();
    if (!iterator_1.o())
      throw NoSuchElementException_init_$Create$();
    // Inline function 'com.seekzone.app.util.GeoMath.randomPointInPolygon.<anonymous>' call
    var minValue_0 = iterator_1.p().kf_1;
    while (iterator_1.o()) {
      // Inline function 'com.seekzone.app.util.GeoMath.randomPointInPolygon.<anonymous>' call
      var v_1 = iterator_1.p().kf_1;
      // Inline function 'kotlin.comparisons.minOf' call
      var a_1 = minValue_0;
      minValue_0 = Math.min(a_1, v_1);
    }
    var minLon = minValue_0;
    // Inline function 'kotlin.collections.maxOf' call
    var iterator_2 = polygon.n();
    if (!iterator_2.o())
      throw NoSuchElementException_init_$Create$();
    // Inline function 'com.seekzone.app.util.GeoMath.randomPointInPolygon.<anonymous>' call
    var maxValue_0 = iterator_2.p().kf_1;
    while (iterator_2.o()) {
      // Inline function 'com.seekzone.app.util.GeoMath.randomPointInPolygon.<anonymous>' call
      var v_2 = iterator_2.p().kf_1;
      // Inline function 'kotlin.comparisons.maxOf' call
      var a_2 = maxValue_0;
      maxValue_0 = Math.max(a_2, v_2);
    }
    var maxLon = maxValue_0;
    if (maxLat - minLat < 1.0E-7 ? true : maxLon - minLon < 1.0E-7)
      return fallbackCenter;
    // Inline function 'kotlin.repeat' call
    // Inline function 'kotlin.contracts.contract' call
    var inductionVariable = 0;
    if (inductionVariable < 45)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'com.seekzone.app.util.GeoMath.randomPointInPolygon.<anonymous>' call
        var lat = Default_getInstance().o7(minLat, maxLat);
        var lon = Default_getInstance().o7(minLon, maxLon);
        if (GeoMath_instance.lf(lat, lon, polygon)) {
          return new LatLon(lat, lon);
        }
      }
       while (inductionVariable < 45);
    return fallbackCenter;
  };
  protoOf(GeoMath).dj = function (polygon, targetRadiusMeters, fallbackCenter) {
    if (polygon.s() < 3)
      return fallbackCenter;
    // Inline function 'kotlin.collections.minOf' call
    var iterator = polygon.n();
    if (!iterator.o())
      throw NoSuchElementException_init_$Create$();
    // Inline function 'com.seekzone.app.util.GeoMath.randomCircleCenterInsidePolygon.<anonymous>' call
    var minValue = iterator.p().jf_1;
    while (iterator.o()) {
      // Inline function 'com.seekzone.app.util.GeoMath.randomCircleCenterInsidePolygon.<anonymous>' call
      var v = iterator.p().jf_1;
      // Inline function 'kotlin.comparisons.minOf' call
      var a = minValue;
      minValue = Math.min(a, v);
    }
    var minLat = minValue;
    // Inline function 'kotlin.collections.maxOf' call
    var iterator_0 = polygon.n();
    if (!iterator_0.o())
      throw NoSuchElementException_init_$Create$();
    // Inline function 'com.seekzone.app.util.GeoMath.randomCircleCenterInsidePolygon.<anonymous>' call
    var maxValue = iterator_0.p().jf_1;
    while (iterator_0.o()) {
      // Inline function 'com.seekzone.app.util.GeoMath.randomCircleCenterInsidePolygon.<anonymous>' call
      var v_0 = iterator_0.p().jf_1;
      // Inline function 'kotlin.comparisons.maxOf' call
      var a_0 = maxValue;
      maxValue = Math.max(a_0, v_0);
    }
    var maxLat = maxValue;
    // Inline function 'kotlin.collections.minOf' call
    var iterator_1 = polygon.n();
    if (!iterator_1.o())
      throw NoSuchElementException_init_$Create$();
    // Inline function 'com.seekzone.app.util.GeoMath.randomCircleCenterInsidePolygon.<anonymous>' call
    var minValue_0 = iterator_1.p().kf_1;
    while (iterator_1.o()) {
      // Inline function 'com.seekzone.app.util.GeoMath.randomCircleCenterInsidePolygon.<anonymous>' call
      var v_1 = iterator_1.p().kf_1;
      // Inline function 'kotlin.comparisons.minOf' call
      var a_1 = minValue_0;
      minValue_0 = Math.min(a_1, v_1);
    }
    var minLon = minValue_0;
    // Inline function 'kotlin.collections.maxOf' call
    var iterator_2 = polygon.n();
    if (!iterator_2.o())
      throw NoSuchElementException_init_$Create$();
    // Inline function 'com.seekzone.app.util.GeoMath.randomCircleCenterInsidePolygon.<anonymous>' call
    var maxValue_0 = iterator_2.p().kf_1;
    while (iterator_2.o()) {
      // Inline function 'com.seekzone.app.util.GeoMath.randomCircleCenterInsidePolygon.<anonymous>' call
      var v_2 = iterator_2.p().kf_1;
      // Inline function 'kotlin.comparisons.maxOf' call
      var a_2 = maxValue_0;
      maxValue_0 = Math.max(a_2, v_2);
    }
    var maxLon = maxValue_0;
    if (maxLat - minLat < 1.0E-7 ? true : maxLon - minLon < 1.0E-7)
      return fallbackCenter;
    var bestCandidate = fallbackCenter;
    var tmp;
    if (this.lf(fallbackCenter.jf_1, fallbackCenter.kf_1, polygon)) {
      tmp = this.un(fallbackCenter.jf_1, fallbackCenter.kf_1, polygon);
    } else {
      tmp = 0.0;
    }
    var bestClearance = tmp;
    // Inline function 'kotlin.collections.mutableListOf' call
    var fittingCandidates = ArrayList_init_$Create$();
    // Inline function 'kotlin.repeat' call
    // Inline function 'kotlin.contracts.contract' call
    var inductionVariable = 0;
    if (inductionVariable < 60)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'com.seekzone.app.util.GeoMath.randomCircleCenterInsidePolygon.<anonymous>' call
        var lat = Default_getInstance().o7(minLat, maxLat);
        var lon = Default_getInstance().o7(minLon, maxLon);
        if (GeoMath_instance.lf(lat, lon, polygon)) {
          var clearance = GeoMath_instance.un(lat, lon, polygon);
          if (clearance >= targetRadiusMeters * 0.85) {
            fittingCandidates.k(new LatLon(lat, lon));
          }
          if (clearance > bestClearance) {
            bestClearance = clearance;
            bestCandidate = new LatLon(lat, lon);
          }
        }
      }
       while (inductionVariable < 60);
    var tmp_0;
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!fittingCandidates.v()) {
      tmp_0 = fittingCandidates.z(Default_getInstance().h5(fittingCandidates.s()));
    } else {
      tmp_0 = bestCandidate;
    }
    return tmp_0;
  };
  var GeoMath_instance;
  function GeoMath_getInstance() {
    return GeoMath_instance;
  }
  function room($this, id) {
    // Inline function 'kotlin.collections.getOrPut' call
    var this_0 = $this.vn_1;
    var value = this_0.f2(id);
    var tmp;
    if (value == null) {
      // Inline function 'com.seekzone.app.web.WebEngineBridge.room.<anonymous>' call
      var answer = new Room(new GameEngine(), new BotAiEngine());
      this_0.x1(id, answer);
      tmp = answer;
    } else {
      tmp = value;
    }
    return tmp;
  }
  function stateObj($this, st) {
    var tmp = to('matchId', st.m8_1);
    var tmp_0 = to('zoneCode', st.n8_1.fa_1);
    var tmp_1 = to('config', configObj($this, st.n8_1));
    var tmp_2 = to('phase', st.o8_1.u5_1);
    var tmp_3 = to('countdownEndsAt', st.p8_1.a6());
    var tmp_4 = to('startedAt', st.q8_1.a6());
    var tmp_5 = to('hidingEndsAt', st.r8_1.a6());
    var tmp_6 = to('matchEndsAt', st.s8_1.a6());
    var tmp_7 = to('currentStage', st.t8_1);
    var tmp_8 = to('nextShrinkAt', st.u8_1.a6());
    var tmp_9 = to('currentZoneLat', st.v8_1);
    var tmp_10 = to('currentZoneLon', st.w8_1);
    var tmp_11 = to('currentZoneRadiusMeters', st.x8_1);
    var tmp_12 = to('nextZoneLat', st.y8_1);
    var tmp_13 = to('nextZoneLon', st.z8_1);
    var tmp_14 = to('nextZoneRadiusMeters', st.a9_1);
    var tmp_15 = to('nextPingAt', st.j9_1.a6());
    var tmp_16 = to('lastPingWaveAt', st.k9_1.a6());
    var tmp_17 = to('lastCoinTickAt', st.l9_1.a6());
    var tmp0_safe_receiver = st.m9_1;
    var tmp_18;
    if (tmp0_safe_receiver == null) {
      tmp_18 = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'com.seekzone.app.web.WebEngineBridge.stateObj.<anonymous>' call
      tmp_18 = json([to('lat', tmp0_safe_receiver.jf_1), to('lon', tmp0_safe_receiver.kf_1)]);
    }
    var tmp1_elvis_lhs = tmp_18;
    var tmp_19 = to('meetingPoint', tmp1_elvis_lhs == null ? null : tmp1_elvis_lhs);
    // Inline function 'kotlin.collections.map' call
    var this_0 = st.n9_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var tmp0_iterator = this_0.n();
    while (tmp0_iterator.o()) {
      var item = tmp0_iterator.p();
      // Inline function 'com.seekzone.app.web.WebEngineBridge.stateObj.<anonymous>' call
      var tmp$ret$2 = playerObj(WebEngineBridge_getInstance(), item);
      destination.k(tmp$ret$2);
    }
    var tmp_20 = to('players', destination);
    // Inline function 'kotlin.collections.map' call
    var this_1 = st.o9_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var tmp0_iterator_0 = this_1.n();
    while (tmp0_iterator_0.o()) {
      var item_0 = tmp0_iterator_0.p();
      // Inline function 'com.seekzone.app.web.WebEngineBridge.stateObj.<anonymous>' call
      var tmp$ret$5 = json([to('id', item_0.ne_1), to('type', item_0.oe_1.u5_1), to('ownerId', item_0.pe_1), to('ownerName', item_0.qe_1), to('lat', item_0.re_1), to('lon', item_0.se_1), to('radiusMeters', item_0.te_1), to('createdAt', item_0.ue_1.a6()), to('expiresAt', item_0.ve_1.a6()), to('triggered', item_0.we_1)]);
      destination_0.k(tmp$ret$5);
    }
    var tmp_21 = to('deployedObjects', destination_0);
    // Inline function 'kotlin.collections.map' call
    var this_2 = st.p9_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
    var tmp0_iterator_1 = this_2.n();
    while (tmp0_iterator_1.o()) {
      var item_1 = tmp0_iterator_1.p();
      // Inline function 'com.seekzone.app.web.WebEngineBridge.stateObj.<anonymous>' call
      var tmp_22 = to('id', item_1.dk_1);
      var tmp_23 = to('lat', item_1.ek_1);
      var tmp_24 = to('lon', item_1.fk_1);
      var tmp_25 = to('bonusCredits', item_1.gk_1);
      var tmp0_safe_receiver_0 = item_1.hk_1;
      var tmp$ret$8 = json([tmp_22, tmp_23, tmp_24, tmp_25, to('bonusItem', tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.u5_1), to('spawnedAt', item_1.ik_1.a6())]);
      destination_1.k(tmp$ret$8);
    }
    var tmp_26 = to('airdrops', destination_1);
    var tmp_27 = to('redScore', st.t9_1);
    var tmp_28 = to('blueScore', st.u9_1);
    var tmp_29 = to('bombFuseEndsAt', st.w9_1.a6());
    // Inline function 'kotlin.collections.map' call
    var this_3 = st.y9_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
    var tmp0_iterator_2 = this_3.n();
    while (tmp0_iterator_2.o()) {
      var item_2 = tmp0_iterator_2.p();
      // Inline function 'com.seekzone.app.web.WebEngineBridge.stateObj.<anonymous>' call
      var tmp$ret$11 = json([to('id', item_2.ql_1), to('senderId', item_2.rl_1), to('senderName', item_2.sl_1), to('text', item_2.tl_1), to('teamOnly', item_2.ul_1), to('recipientId', item_2.vl_1), to('senderRole', item_2.xl_1.u5_1), to('timestamp', item_2.yl_1.a6())]);
      destination_2.k(tmp$ret$11);
    }
    var tmp_30 = to('chatMessages', destination_2);
    // Inline function 'kotlin.collections.map' call
    var this_4 = st.z9_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_4, 10));
    var tmp0_iterator_3 = this_4.n();
    while (tmp0_iterator_3.o()) {
      var item_3 = tmp0_iterator_3.p();
      // Inline function 'com.seekzone.app.web.WebEngineBridge.stateObj.<anonymous>' call
      var tmp$ret$14 = json([to('id', item_3.uj_1), to('senderId', item_3.vj_1), to('senderName', item_3.wj_1), to('label', item_3.xj_1), to('lat', item_3.yj_1), to('lon', item_3.zj_1), to('teamOnly', item_3.ak_1), to('expiresAt', item_3.bk_1.a6())]);
      destination_3.k(tmp$ret$14);
    }
    var tmp_31 = to('quickPings', destination_3);
    // Inline function 'kotlin.collections.map' call
    var this_5 = st.aa_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_4 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_5, 10));
    var tmp0_iterator_4 = this_5.n();
    while (tmp0_iterator_4.o()) {
      var item_4 = tmp0_iterator_4.p();
      // Inline function 'com.seekzone.app.web.WebEngineBridge.stateObj.<anonymous>' call
      var tmp$ret$17 = json([to('id', item_4.kk_1), to('title', item_4.lk_1), to('message', item_4.mk_1), to('isUrgent', item_4.nk_1), to('timestamp', item_4.ok_1.a6())]);
      destination_4.k(tmp$ret$17);
    }
    return json([tmp, tmp_0, tmp_1, tmp_2, tmp_3, tmp_4, tmp_5, tmp_6, tmp_7, tmp_8, tmp_9, tmp_10, tmp_11, tmp_12, tmp_13, tmp_14, tmp_15, tmp_16, tmp_17, tmp_19, tmp_20, tmp_21, tmp_26, tmp_27, tmp_28, tmp_29, tmp_30, tmp_31, to('alerts', destination_4), to('winnerTitle', st.ba_1), to('winnerSubtitle', st.ca_1), to('rolesRevealed', st.da_1), to('sequence', st.ea_1.a6())]);
  }
  function playerObj($this, p) {
    var tmp = to('id', p.pc_1);
    var tmp_0 = to('name', p.qc_1);
    var tmp_1 = to('avatarColor', p.rc_1.a6());
    var tmp_2 = to('tagPin', p.sc_1);
    var tmp_3 = to('isHost', p.tc_1);
    var tmp_4 = to('isBot', p.uc_1);
    var tmp_5 = to('isSpectator', p.vc_1);
    var tmp_6 = to('role', p.wc_1.u5_1);
    var tmp0_safe_receiver = p.xc_1;
    return json([tmp, tmp_0, tmp_1, tmp_2, tmp_3, tmp_4, tmp_5, tmp_6, to('preferredRole', tmp0_safe_receiver == null ? null : tmp0_safe_receiver.u5_1), to('lat', p.yc_1), to('lon', p.zc_1), to('bearing', p.ad_1), to('lastPingLat', p.bd_1), to('lastPingLon', p.cd_1), to('pingCircleLat', p.dd_1), to('pingCircleLon', p.ed_1), to('pingCircleRadiusMeters', p.fd_1), to('lastPingUpdatedAt', p.gd_1.a6()), to('lastLocationAt', p.hd_1.a6()), to('credits', p.id_1), to('tagsCount', p.jd_1), to('score', p.kd_1), to('distanceWalkedMeters', p.ld_1), to('closestCallMeters', p.md_1), to('isAlive', p.nd_1), to('isFrozen', p.od_1), to('frozenSinceAt', p.pd_1.a6()), to('ghostUntil', p.qd_1.a6()), to('shieldUntil', p.rd_1.a6()), to('shieldRemainingMs', p.sd_1.a6()), to('undercoverUntil', p.td_1.a6()), to('scannerUntil', p.ud_1.a6()), to('scannerTargetId', p.vd_1), to('revealUntil', p.wd_1.a6()), to('sixthSenseUntil', p.xd_1.a6()), to('freezeSeekersUntil', p.yd_1.a6()), to('freezeAnchorLat', p.zd_1), to('freezeAnchorLon', p.ae_1), to('gutFeelingUntil', p.be_1.a6()), to('trackerUntil', p.ce_1.a6()), to('outOfZoneSeconds', p.de_1), to('carryingFlagTeam', p.ee_1), to('assassinTargetId', p.fe_1), to('tasksCompleted', p.ge_1), to('revealedClueIds', p.he_1)]);
  }
  function configObj($this, cfg) {
    var tmp = to('mode', cfg.ha_1.u5_1);
    var tmp_0 = to('centerLat', cfg.ja_1);
    var tmp_1 = to('centerLon', cfg.ka_1);
    var tmp_2 = to('zoneShape', cfg.la_1.u5_1);
    var tmp_3 = to('zoneCode', cfg.fa_1);
    var tmp_4 = to('initialRadiusMeters', cfg.na_1);
    var tmp_5 = to('finalRadiusMeters', cfg.oa_1);
    var tmp_6 = to('shrinkStages', cfg.pa_1);
    var tmp_7 = to('timeInLastZoneSeconds', cfg.ra_1);
    var tmp_8 = to('transitionDurationSeconds', cfg.sa_1);
    var tmp_9 = to('zoneMoveDurationSeconds', cfg.ta_1);
    var tmp_10 = to('zoneShiftMode', cfg.ua_1.u5_1);
    var tmp_11 = to('matchDurationMinutes', cfg.va_1);
    var tmp_12 = to('noTimeLimit', cfg.wa_1);
    var tmp_13 = to('hidingDurationSeconds', cfg.xa_1);
    var tmp_14 = to('secretRoles', cfg.ya_1);
    var tmp_15 = to('seekerCount', cfg.za_1);
    var tmp_16 = to('teamsLocked', cfg.ab_1);
    var tmp_17 = to('taggingMethod', cfg.bb_1.u5_1);
    var tmp_18 = to('autoTagEnabled', cfg.cb_1);
    var tmp_19 = to('autoTagSeconds', cfg.db_1);
    var tmp_20 = to('autoTagDisputeConfirm', cfg.eb_1);
    var tmp_21 = to('tagRadiusMeters', cfg.fb_1);
    var tmp_22 = to('pingsEnabled', cfg.gb_1);
    var tmp_23 = to('pingIntervalSeconds', cfg.hb_1);
    var tmp_24 = to('dynamicEndgamePings', cfg.ib_1);
    var tmp_25 = to('immediateFirstPing', cfg.jb_1);
    var tmp_26 = to('pingWithNames', cfg.kb_1);
    var tmp_27 = to('taggerNamesVisible', cfg.lb_1);
    var tmp_28 = to('showNameAboveAll', cfg.mb_1);
    var tmp_29 = to('vaguePingsEnabled', cfg.nb_1);
    var tmp_30 = to('vaguePingRadiusMeters', cfg.ob_1);
    var tmp_31 = to('pingTargetFilter', cfg.pb_1.u5_1);
    var tmp_32 = to('removePingsAfterSeconds', cfg.qb_1);
    var tmp_33 = to('outOfZoneGraceSeconds', cfg.rb_1);
    var tmp_34 = to('outOfZonePingEnabled', cfg.sb_1);
    var tmp_35 = to('itemsEconomyEnabled', cfg.tb_1);
    var tmp_36 = to('hiderShopEnabled', cfg.ub_1);
    var tmp_37 = to('creditsMode', cfg.vb_1.u5_1);
    var tmp_38 = to('creditsPerMinute', cfg.wb_1);
    var tmp_39 = to('creditsPerTag', cfg.xb_1);
    var tmp_40 = to('startingCredits', cfg.yb_1);
    var tmp_41 = to('hiderCooldownSeconds', cfg.zb_1);
    var tmp_42 = to('seekerCooldownSeconds', cfg.ac_1);
    // Inline function 'kotlin.collections.map' call
    var this_0 = cfg.cc_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var tmp0_iterator = this_0.n();
    while (tmp0_iterator.o()) {
      var item = tmp0_iterator.p();
      // Inline function 'com.seekzone.app.web.WebEngineBridge.configObj.<anonymous>' call
      var tmp$ret$0 = item.u5_1;
      destination.k(tmp$ret$0);
    }
    return json([tmp, tmp_0, tmp_1, tmp_2, tmp_3, tmp_4, tmp_5, tmp_6, tmp_7, tmp_8, tmp_9, tmp_10, tmp_11, tmp_12, tmp_13, tmp_14, tmp_15, tmp_16, tmp_17, tmp_18, tmp_19, tmp_20, tmp_21, tmp_22, tmp_23, tmp_24, tmp_25, tmp_26, tmp_27, tmp_28, tmp_29, tmp_30, tmp_31, tmp_32, tmp_33, tmp_34, tmp_35, tmp_36, tmp_37, tmp_38, tmp_39, tmp_40, tmp_41, tmp_42, to('enabledItems', destination)]);
  }
  function dnum($this, x) {
    var tmp;
    if (x != null ? typeof x == 'number' : false) {
      tmp = numberToDouble(isNumber(x) ? x : THROW_CCE());
    } else {
      tmp = null;
    }
    return tmp;
  }
  function dstr($this, x) {
    var tmp;
    if (x != null ? typeof x == 'string' : false) {
      tmp = (!(x == null) ? typeof x === 'string' : false) ? x : THROW_CCE();
    } else {
      tmp = null;
    }
    return tmp;
  }
  function dbool($this, x) {
    var tmp;
    if (x != null ? typeof x == 'boolean' : false) {
      tmp = (!(x == null) ? typeof x === 'boolean' : false) ? x : THROW_CCE();
    } else {
      tmp = false;
    }
    return tmp;
  }
  function playerJson($this, p) {
    return json([to('id', p.pc_1), to('name', p.qc_1), to('isHost', p.tc_1), to('isBot', p.uc_1), to('isSpectator', p.vc_1), to('role', p.wc_1.u5_1), to('lat', p.yc_1), to('lon', p.zc_1), to('bearing', p.ad_1), to('lastPingLat', p.bd_1), to('lastPingLon', p.cd_1), to('lastPingUpdatedAt', p.gd_1.a6()), to('pingCircleLat', p.dd_1), to('pingCircleLon', p.ed_1), to('pingCircleRadiusMeters', p.fd_1), to('credits', p.id_1), to('score', p.kd_1), to('tagsCount', p.jd_1), to('isAlive', p.nd_1), to('isFrozen', p.od_1), to('ghostUntil', p.qd_1.a6()), to('shieldRemainingMs', p.sd_1.a6()), to('scannerUntil', p.ud_1.a6()), to('outOfZoneSeconds', p.de_1), to('distanceWalkedMeters', p.ld_1), to('closestCallMeters', p.md_1), to('avatarColor', p.rc_1.a6())]);
  }
  function stateJson($this, st) {
    var tmp = JSON;
    var tmp_0 = to('matchId', st.m8_1);
    var tmp_1 = to('phase', st.o8_1.u5_1);
    var tmp_2 = to('startedAt', st.q8_1.a6());
    var tmp_3 = to('hidingEndsAt', st.r8_1.a6());
    var tmp_4 = to('matchEndsAt', st.s8_1.a6());
    var tmp_5 = to('currentStage', st.t8_1);
    var tmp_6 = to('nextShrinkAt', st.u8_1.a6());
    var tmp_7 = to('nextPingAt', st.j9_1.a6());
    var tmp_8 = to('lastPingWaveAt', st.k9_1.a6());
    var tmp_9 = to('zone', json([to('lat', st.v8_1), to('lon', st.w8_1), to('radius', st.x8_1), to('nextLat', st.y8_1), to('nextLon', st.z8_1), to('nextRadius', st.a9_1)]));
    // Inline function 'kotlin.collections.map' call
    var this_0 = st.n9_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var tmp0_iterator = this_0.n();
    while (tmp0_iterator.o()) {
      var item = tmp0_iterator.p();
      // Inline function 'com.seekzone.app.web.WebEngineBridge.stateJson.<anonymous>' call
      var tmp$ret$0 = playerJson(WebEngineBridge_getInstance(), item);
      destination.k(tmp$ret$0);
    }
    var tmp_10 = to('players', destination);
    // Inline function 'kotlin.collections.map' call
    var this_1 = st.aa_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var tmp0_iterator_0 = this_1.n();
    while (tmp0_iterator_0.o()) {
      var item_0 = tmp0_iterator_0.p();
      // Inline function 'com.seekzone.app.web.WebEngineBridge.stateJson.<anonymous>' call
      var tmp$ret$3 = json([to('id', item_0.kk_1), to('title', item_0.lk_1), to('message', item_0.mk_1), to('urgent', item_0.nk_1), to('timestamp', item_0.ok_1.a6())]);
      destination_0.k(tmp$ret$3);
    }
    var tmp_11 = to('alerts', destination_0);
    // Inline function 'kotlin.collections.map' call
    var this_2 = st.o9_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
    var tmp0_iterator_1 = this_2.n();
    while (tmp0_iterator_1.o()) {
      var item_1 = tmp0_iterator_1.p();
      // Inline function 'com.seekzone.app.web.WebEngineBridge.stateJson.<anonymous>' call
      var tmp$ret$6 = json([to('id', item_1.ne_1), to('type', item_1.oe_1.u5_1), to('ownerId', item_1.pe_1), to('ownerName', item_1.qe_1), to('lat', item_1.re_1), to('lon', item_1.se_1), to('radius', item_1.te_1), to('expiresAt', item_1.ve_1.a6()), to('triggered', item_1.we_1)]);
      destination_1.k(tmp$ret$6);
    }
    var tmp_12 = to('objects', destination_1);
    // Inline function 'kotlin.collections.map' call
    var this_3 = st.p9_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
    var tmp0_iterator_2 = this_3.n();
    while (tmp0_iterator_2.o()) {
      var item_2 = tmp0_iterator_2.p();
      // Inline function 'com.seekzone.app.web.WebEngineBridge.stateJson.<anonymous>' call
      var tmp$ret$9 = json([to('lat', item_2.ek_1), to('lon', item_2.fk_1), to('credits', item_2.gk_1)]);
      destination_2.k(tmp$ret$9);
    }
    var tmp_13 = to('airdrops', destination_2);
    // Inline function 'kotlin.collections.map' call
    var this_4 = st.y9_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_4, 10));
    var tmp0_iterator_3 = this_4.n();
    while (tmp0_iterator_3.o()) {
      var item_3 = tmp0_iterator_3.p();
      // Inline function 'com.seekzone.app.web.WebEngineBridge.stateJson.<anonymous>' call
      var tmp$ret$12 = json([to('id', item_3.ql_1), to('senderId', item_3.rl_1), to('senderName', item_3.sl_1), to('text', item_3.tl_1), to('teamOnly', item_3.ul_1), to('senderRole', item_3.xl_1.u5_1), to('timestamp', item_3.yl_1.a6())]);
      destination_3.k(tmp$ret$12);
    }
    var tmp_14 = to('chat', destination_3);
    // Inline function 'kotlin.collections.map' call
    var this_5 = st.z9_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_4 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_5, 10));
    var tmp0_iterator_4 = this_5.n();
    while (tmp0_iterator_4.o()) {
      var item_4 = tmp0_iterator_4.p();
      // Inline function 'com.seekzone.app.web.WebEngineBridge.stateJson.<anonymous>' call
      var tmp$ret$15 = json([to('id', item_4.uj_1), to('senderName', item_4.wj_1), to('label', item_4.xj_1), to('lat', item_4.yj_1), to('lon', item_4.zj_1), to('expiresAt', item_4.bk_1.a6())]);
      destination_4.k(tmp$ret$15);
    }
    var tmp_15 = to('quickPings', destination_4);
    var tmp0_safe_receiver = st.m9_1;
    var tmp_16;
    if (tmp0_safe_receiver == null) {
      tmp_16 = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'com.seekzone.app.web.WebEngineBridge.stateJson.<anonymous>' call
      tmp_16 = json([to('lat', tmp0_safe_receiver.jf_1), to('lon', tmp0_safe_receiver.kf_1)]);
    }
    var tmp1_elvis_lhs = tmp_16;
    return tmp.stringify(json([tmp_0, tmp_1, tmp_2, tmp_3, tmp_4, tmp_5, tmp_6, tmp_7, tmp_8, tmp_9, tmp_10, tmp_11, tmp_12, tmp_13, tmp_14, tmp_15, to('meetingPoint', tmp1_elvis_lhs == null ? null : tmp1_elvis_lhs), to('winnerTitle', st.ba_1), to('winnerSubtitle', st.ca_1), to('config', configJson($this, st.n8_1))]));
  }
  function configJson($this, cfg) {
    return json([to('mode', cfg.ha_1.u5_1), to('centerLat', cfg.ja_1), to('centerLon', cfg.ka_1), to('zoneShape', cfg.la_1.u5_1), to('initialRadiusMeters', cfg.na_1), to('shrinkStages', cfg.pa_1), to('timeInLastZoneSeconds', cfg.ra_1), to('transitionDurationSeconds', cfg.sa_1), to('matchDurationMinutes', cfg.va_1), to('noTimeLimit', cfg.wa_1), to('hidingDurationSeconds', cfg.xa_1), to('secretRoles', cfg.ya_1), to('seekerCount', cfg.za_1), to('teamsLocked', cfg.ab_1), to('taggingMethod', cfg.bb_1.u5_1), to('autoTagEnabled', cfg.cb_1), to('autoTagSeconds', cfg.db_1), to('tagRadiusMeters', cfg.fb_1), to('pingsEnabled', cfg.gb_1), to('pingIntervalSeconds', cfg.hb_1), to('immediateFirstPing', cfg.jb_1), to('vaguePingsEnabled', cfg.nb_1), to('vaguePingRadiusMeters', cfg.ob_1), to('removePingsAfterSeconds', cfg.qb_1), to('outOfZoneGraceSeconds', cfg.rb_1), to('outOfZonePingEnabled', cfg.sb_1), to('itemsEconomyEnabled', cfg.tb_1), to('hiderShopEnabled', cfg.ub_1), to('creditsMode', cfg.vb_1.u5_1), to('creditsPerMinute', cfg.wb_1), to('creditsPerTag', cfg.xb_1), to('startingCredits', cfg.yb_1), to('hiderCooldownSeconds', cfg.zb_1), to('seekerCooldownSeconds', cfg.ac_1)]);
  }
  function parseConfig($this, j) {
    var base = new MatchConfig();
    if (j == null)
      return base;
    var tmp0_safe_receiver = dstr($this, j.mode);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'com.seekzone.app.web.WebEngineBridge.parseConfig.<anonymous>' call
      // Inline function 'kotlin.Result.getOrNull' call
      // Inline function 'kotlin.runCatching' call
      WebEngineBridge_getInstance();
      var tmp_0;
      try {
        // Inline function 'kotlin.Companion.success' call
        // Inline function 'com.seekzone.app.web.WebEngineBridge.parseConfig.<anonymous>.<anonymous>' call
        var value = valueOf(tmp0_safe_receiver);
        tmp_0 = _Result___init__impl__xyqfz8(value);
      } catch ($p) {
        var tmp_1;
        if ($p instanceof Error) {
          var e = $p;
          // Inline function 'kotlin.Companion.failure' call
          tmp_1 = _Result___init__impl__xyqfz8(createFailure(e));
        } else {
          throw $p;
        }
        tmp_0 = tmp_1;
      }
      var this_0 = tmp_0;
      var tmp_2;
      if (_Result___get_isFailure__impl__jpiriv(this_0)) {
        tmp_2 = null;
      } else {
        var tmp_3 = _Result___get_value__impl__bjfvqg(this_0);
        tmp_2 = (tmp_3 == null ? true : !(tmp_3 == null)) ? tmp_3 : THROW_CCE();
      }
      tmp = tmp_2;
    }
    var tmp1_elvis_lhs = tmp;
    var tmp_4 = tmp1_elvis_lhs == null ? base.ha_1 : tmp1_elvis_lhs;
    var tmp2_elvis_lhs = dnum($this, j.centerLat);
    var tmp_5 = tmp2_elvis_lhs == null ? base.ja_1 : tmp2_elvis_lhs;
    var tmp3_elvis_lhs = dnum($this, j.centerLon);
    var tmp_6 = tmp3_elvis_lhs == null ? base.ka_1 : tmp3_elvis_lhs;
    var tmp4_safe_receiver = dstr($this, j.zoneShape);
    var tmp_7;
    if (tmp4_safe_receiver == null) {
      tmp_7 = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'com.seekzone.app.web.WebEngineBridge.parseConfig.<anonymous>' call
      // Inline function 'kotlin.Result.getOrNull' call
      // Inline function 'kotlin.runCatching' call
      WebEngineBridge_getInstance();
      var tmp_8;
      try {
        // Inline function 'kotlin.Companion.success' call
        // Inline function 'com.seekzone.app.web.WebEngineBridge.parseConfig.<anonymous>.<anonymous>' call
        var value_0 = valueOf_4(tmp4_safe_receiver);
        tmp_8 = _Result___init__impl__xyqfz8(value_0);
      } catch ($p) {
        var tmp_9;
        if ($p instanceof Error) {
          var e_0 = $p;
          // Inline function 'kotlin.Companion.failure' call
          tmp_9 = _Result___init__impl__xyqfz8(createFailure(e_0));
        } else {
          throw $p;
        }
        tmp_8 = tmp_9;
      }
      var this_1 = tmp_8;
      var tmp_10;
      if (_Result___get_isFailure__impl__jpiriv(this_1)) {
        tmp_10 = null;
      } else {
        var tmp_11 = _Result___get_value__impl__bjfvqg(this_1);
        tmp_10 = (tmp_11 == null ? true : !(tmp_11 == null)) ? tmp_11 : THROW_CCE();
      }
      tmp_7 = tmp_10;
    }
    var tmp5_elvis_lhs = tmp_7;
    var tmp_12 = tmp5_elvis_lhs == null ? base.la_1 : tmp5_elvis_lhs;
    var tmp6_elvis_lhs = dnum($this, j.initialRadiusMeters);
    var tmp_13 = tmp6_elvis_lhs == null ? base.na_1 : tmp6_elvis_lhs;
    var tmp7_safe_receiver = dnum($this, j.shrinkStages);
    var tmp8_elvis_lhs = tmp7_safe_receiver == null ? null : numberToInt(tmp7_safe_receiver);
    var tmp_14 = tmp8_elvis_lhs == null ? base.pa_1 : tmp8_elvis_lhs;
    var tmp9_safe_receiver = dnum($this, j.timeInLastZoneSeconds);
    var tmp10_elvis_lhs = tmp9_safe_receiver == null ? null : numberToInt(tmp9_safe_receiver);
    var tmp_15 = tmp10_elvis_lhs == null ? base.ra_1 : tmp10_elvis_lhs;
    var tmp11_safe_receiver = dnum($this, j.transitionDurationSeconds);
    var tmp12_elvis_lhs = tmp11_safe_receiver == null ? null : numberToInt(tmp11_safe_receiver);
    var tmp_16 = tmp12_elvis_lhs == null ? base.sa_1 : tmp12_elvis_lhs;
    var tmp13_safe_receiver = dnum($this, j.matchDurationMinutes);
    var tmp14_elvis_lhs = tmp13_safe_receiver == null ? null : numberToInt(tmp13_safe_receiver);
    var tmp_17 = tmp14_elvis_lhs == null ? base.va_1 : tmp14_elvis_lhs;
    var tmp_18 = dbool($this, j.noTimeLimit) ? true : base.wa_1;
    var tmp15_safe_receiver = dnum($this, j.hidingDurationSeconds);
    var tmp16_elvis_lhs = tmp15_safe_receiver == null ? null : numberToInt(tmp15_safe_receiver);
    var tmp_19 = tmp16_elvis_lhs == null ? base.xa_1 : tmp16_elvis_lhs;
    var tmp_20 = dbool($this, j.secretRoles) ? true : base.ya_1;
    var tmp17_safe_receiver = dnum($this, j.seekerCount);
    var tmp18_elvis_lhs = tmp17_safe_receiver == null ? null : numberToInt(tmp17_safe_receiver);
    var tmp_21 = tmp18_elvis_lhs == null ? base.za_1 : tmp18_elvis_lhs;
    var tmp_22 = dbool($this, j.teamsLocked) ? true : base.ab_1;
    var tmp19_safe_receiver = dstr($this, j.taggingMethod);
    var tmp_23;
    if (tmp19_safe_receiver == null) {
      tmp_23 = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'com.seekzone.app.web.WebEngineBridge.parseConfig.<anonymous>' call
      // Inline function 'kotlin.Result.getOrNull' call
      // Inline function 'kotlin.runCatching' call
      WebEngineBridge_getInstance();
      var tmp_24;
      try {
        // Inline function 'kotlin.Companion.success' call
        // Inline function 'com.seekzone.app.web.WebEngineBridge.parseConfig.<anonymous>.<anonymous>' call
        var value_1 = valueOf_2(tmp19_safe_receiver);
        tmp_24 = _Result___init__impl__xyqfz8(value_1);
      } catch ($p) {
        var tmp_25;
        if ($p instanceof Error) {
          var e_1 = $p;
          // Inline function 'kotlin.Companion.failure' call
          tmp_25 = _Result___init__impl__xyqfz8(createFailure(e_1));
        } else {
          throw $p;
        }
        tmp_24 = tmp_25;
      }
      var this_2 = tmp_24;
      var tmp_26;
      if (_Result___get_isFailure__impl__jpiriv(this_2)) {
        tmp_26 = null;
      } else {
        var tmp_27 = _Result___get_value__impl__bjfvqg(this_2);
        tmp_26 = (tmp_27 == null ? true : !(tmp_27 == null)) ? tmp_27 : THROW_CCE();
      }
      tmp_23 = tmp_26;
    }
    var tmp20_elvis_lhs = tmp_23;
    var tmp_28 = tmp20_elvis_lhs == null ? base.bb_1 : tmp20_elvis_lhs;
    var tmp_29 = dbool($this, j.autoTagEnabled) ? true : base.cb_1;
    var tmp21_safe_receiver = dnum($this, j.autoTagSeconds);
    var tmp22_elvis_lhs = tmp21_safe_receiver == null ? null : numberToInt(tmp21_safe_receiver);
    var tmp_30 = tmp22_elvis_lhs == null ? base.db_1 : tmp22_elvis_lhs;
    var tmp23_elvis_lhs = dnum($this, j.tagRadiusMeters);
    var tmp_31 = tmp23_elvis_lhs == null ? base.fb_1 : tmp23_elvis_lhs;
    var tmp_32 = dbool($this, j.pingsEnabled) ? true : base.gb_1;
    var tmp24_safe_receiver = dnum($this, j.pingIntervalSeconds);
    var tmp25_elvis_lhs = tmp24_safe_receiver == null ? null : numberToInt(tmp24_safe_receiver);
    var tmp_33 = tmp25_elvis_lhs == null ? base.hb_1 : tmp25_elvis_lhs;
    var tmp_34 = dbool($this, j.immediateFirstPing) ? true : base.jb_1;
    var tmp_35 = dbool($this, j.vaguePingsEnabled) ? true : base.nb_1;
    var tmp26_elvis_lhs = dnum($this, j.vaguePingRadiusMeters);
    var tmp_36 = tmp26_elvis_lhs == null ? base.ob_1 : tmp26_elvis_lhs;
    var tmp27_safe_receiver = dnum($this, j.removePingsAfterSeconds);
    var tmp28_elvis_lhs = tmp27_safe_receiver == null ? null : numberToInt(tmp27_safe_receiver);
    var tmp_37 = tmp28_elvis_lhs == null ? base.qb_1 : tmp28_elvis_lhs;
    var tmp29_safe_receiver = dnum($this, j.outOfZoneGraceSeconds);
    var tmp30_elvis_lhs = tmp29_safe_receiver == null ? null : numberToInt(tmp29_safe_receiver);
    var tmp_38 = tmp30_elvis_lhs == null ? base.rb_1 : tmp30_elvis_lhs;
    var tmp_39 = dbool($this, j.outOfZonePingEnabled) ? true : base.sb_1;
    var tmp_40 = dbool($this, j.itemsEconomyEnabled) ? true : base.tb_1;
    var tmp_41 = dbool($this, j.hiderShopEnabled) ? true : base.ub_1;
    var tmp31_safe_receiver = dstr($this, j.creditsMode);
    var tmp_42;
    if (tmp31_safe_receiver == null) {
      tmp_42 = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'com.seekzone.app.web.WebEngineBridge.parseConfig.<anonymous>' call
      // Inline function 'kotlin.Result.getOrNull' call
      // Inline function 'kotlin.runCatching' call
      WebEngineBridge_getInstance();
      var tmp_43;
      try {
        // Inline function 'kotlin.Companion.success' call
        // Inline function 'com.seekzone.app.web.WebEngineBridge.parseConfig.<anonymous>.<anonymous>' call
        var value_2 = valueOf_3(tmp31_safe_receiver);
        tmp_43 = _Result___init__impl__xyqfz8(value_2);
      } catch ($p) {
        var tmp_44;
        if ($p instanceof Error) {
          var e_2 = $p;
          // Inline function 'kotlin.Companion.failure' call
          tmp_44 = _Result___init__impl__xyqfz8(createFailure(e_2));
        } else {
          throw $p;
        }
        tmp_43 = tmp_44;
      }
      var this_3 = tmp_43;
      var tmp_45;
      if (_Result___get_isFailure__impl__jpiriv(this_3)) {
        tmp_45 = null;
      } else {
        var tmp_46 = _Result___get_value__impl__bjfvqg(this_3);
        tmp_45 = (tmp_46 == null ? true : !(tmp_46 == null)) ? tmp_46 : THROW_CCE();
      }
      tmp_42 = tmp_45;
    }
    var tmp32_elvis_lhs = tmp_42;
    var tmp_47 = tmp32_elvis_lhs == null ? base.vb_1 : tmp32_elvis_lhs;
    var tmp33_safe_receiver = dnum($this, j.creditsPerMinute);
    var tmp34_elvis_lhs = tmp33_safe_receiver == null ? null : numberToInt(tmp33_safe_receiver);
    var tmp_48 = tmp34_elvis_lhs == null ? base.wb_1 : tmp34_elvis_lhs;
    var tmp35_safe_receiver = dnum($this, j.creditsPerTag);
    var tmp36_elvis_lhs = tmp35_safe_receiver == null ? null : numberToInt(tmp35_safe_receiver);
    var tmp_49 = tmp36_elvis_lhs == null ? base.xb_1 : tmp36_elvis_lhs;
    var tmp37_safe_receiver = dnum($this, j.startingCredits);
    var tmp38_elvis_lhs = tmp37_safe_receiver == null ? null : numberToInt(tmp37_safe_receiver);
    var tmp_50 = tmp38_elvis_lhs == null ? base.yb_1 : tmp38_elvis_lhs;
    var tmp39_safe_receiver = dnum($this, j.hiderCooldownSeconds);
    var tmp40_elvis_lhs = tmp39_safe_receiver == null ? null : numberToInt(tmp39_safe_receiver);
    var tmp_51 = tmp40_elvis_lhs == null ? base.zb_1 : tmp40_elvis_lhs;
    var tmp41_safe_receiver = dnum($this, j.seekerCooldownSeconds);
    var tmp42_elvis_lhs = tmp41_safe_receiver == null ? null : numberToInt(tmp41_safe_receiver);
    return base.ij(VOID, VOID, tmp_4, VOID, tmp_5, tmp_6, tmp_12, VOID, tmp_13, VOID, tmp_14, VOID, tmp_15, tmp_16, VOID, VOID, tmp_17, tmp_18, tmp_19, tmp_20, tmp_21, tmp_22, tmp_28, tmp_29, tmp_30, VOID, tmp_31, tmp_32, tmp_33, VOID, tmp_34, VOID, VOID, VOID, tmp_35, tmp_36, VOID, tmp_37, tmp_38, tmp_39, tmp_40, tmp_41, tmp_47, tmp_48, tmp_49, tmp_50, tmp_51, tmp42_elvis_lhs == null ? base.ac_1 : tmp42_elvis_lhs);
  }
  function WebEngineBridge$botTickJson$lambda($r, $now) {
    return function (intent) {
      $r.wn_1.rj(intent, $now);
      return Unit_instance;
    };
  }
  function WebEngineBridge() {
    WebEngineBridge_instance = this;
    var tmp = this;
    // Inline function 'kotlin.collections.mutableMapOf' call
    tmp.vn_1 = LinkedHashMap_init_$Create$();
  }
  protoOf(WebEngineBridge).createRoom = function (roomId, hostId, hostName, configJson) {
    var r = new Room(new GameEngine(), new BotAiEngine());
    // Inline function 'kotlin.collections.set' call
    this.vn_1.x1(roomId, r);
    var tmp;
    // Inline function 'kotlin.text.isNullOrBlank' call
    // Inline function 'kotlin.contracts.contract' call
    if (configJson == null ? true : isBlank(configJson)) {
      tmp = null;
    } else {
      var tmp_0 = JSON.parse(configJson);
      tmp = (tmp_0 == null ? true : tmp_0) ? tmp_0 : THROW_CCE();
    }
    var cfg = parseConfig(this, tmp);
    var host = new PlayerState(hostId, hostName, VOID, VOID, true);
    r.wn_1.hj(host, cfg);
    return this.fullStateJson(roomId);
  };
  protoOf(WebEngineBridge).applyIntentJson = function (roomId, intentJson) {
    var r = room(this, roomId);
    var tmp = JSON.parse(intentJson);
    var i = (tmp == null ? true : tmp) ? tmp : THROW_CCE();
    var tmp0_elvis_lhs = dstr(this, i.playerId);
    var tmp_0 = tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
    var tmp1_elvis_lhs = dstr(this, i.playerName);
    var tmp_1 = tmp1_elvis_lhs == null ? '' : tmp1_elvis_lhs;
    var tmp2_elvis_lhs = dstr(this, i.type);
    var tmp_2 = tmp2_elvis_lhs == null ? '' : tmp2_elvis_lhs;
    var tmp3_elvis_lhs = dnum(this, i.lat);
    var tmp_3 = tmp3_elvis_lhs == null ? 0.0 : tmp3_elvis_lhs;
    var tmp4_elvis_lhs = dnum(this, i.lon);
    var tmp_4 = tmp4_elvis_lhs == null ? 0.0 : tmp4_elvis_lhs;
    var tmp5_elvis_lhs = dnum(this, i.bearing);
    var tmp_5 = tmp5_elvis_lhs == null ? 0.0 : tmp5_elvis_lhs;
    var tmp_6 = dstr(this, i.targetId);
    var tmp_7 = dstr(this, i.pinEntered);
    var tmp6_safe_receiver = dstr(this, i.itemType);
    var tmp_8;
    if (tmp6_safe_receiver == null) {
      tmp_8 = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'com.seekzone.app.web.WebEngineBridge.applyIntentJson.<anonymous>' call
      // Inline function 'kotlin.Result.getOrNull' call
      // Inline function 'kotlin.runCatching' call
      WebEngineBridge_getInstance();
      var tmp_9;
      try {
        // Inline function 'kotlin.Companion.success' call
        // Inline function 'com.seekzone.app.web.WebEngineBridge.applyIntentJson.<anonymous>.<anonymous>' call
        var value = valueOf_1(tmp6_safe_receiver);
        tmp_9 = _Result___init__impl__xyqfz8(value);
      } catch ($p) {
        var tmp_10;
        if ($p instanceof Error) {
          var e = $p;
          // Inline function 'kotlin.Companion.failure' call
          tmp_10 = _Result___init__impl__xyqfz8(createFailure(e));
        } else {
          throw $p;
        }
        tmp_9 = tmp_10;
      }
      var this_0 = tmp_9;
      var tmp_11;
      if (_Result___get_isFailure__impl__jpiriv(this_0)) {
        tmp_11 = null;
      } else {
        var tmp_12 = _Result___get_value__impl__bjfvqg(this_0);
        tmp_11 = (tmp_12 == null ? true : !(tmp_12 == null)) ? tmp_12 : THROW_CCE();
      }
      tmp_8 = tmp_11;
    }
    var tmp_13 = tmp_8;
    var tmp7_safe_receiver = dstr(this, i.roleChoice);
    var tmp_14;
    if (tmp7_safe_receiver == null) {
      tmp_14 = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'com.seekzone.app.web.WebEngineBridge.applyIntentJson.<anonymous>' call
      // Inline function 'kotlin.Result.getOrNull' call
      // Inline function 'kotlin.runCatching' call
      WebEngineBridge_getInstance();
      var tmp_15;
      try {
        // Inline function 'kotlin.Companion.success' call
        // Inline function 'com.seekzone.app.web.WebEngineBridge.applyIntentJson.<anonymous>.<anonymous>' call
        var value_0 = valueOf_0(tmp7_safe_receiver);
        tmp_15 = _Result___init__impl__xyqfz8(value_0);
      } catch ($p) {
        var tmp_16;
        if ($p instanceof Error) {
          var e_0 = $p;
          // Inline function 'kotlin.Companion.failure' call
          tmp_16 = _Result___init__impl__xyqfz8(createFailure(e_0));
        } else {
          throw $p;
        }
        tmp_15 = tmp_16;
      }
      var this_1 = tmp_15;
      var tmp_17;
      if (_Result___get_isFailure__impl__jpiriv(this_1)) {
        tmp_17 = null;
      } else {
        var tmp_18 = _Result___get_value__impl__bjfvqg(this_1);
        tmp_17 = (tmp_18 == null ? true : !(tmp_18 == null)) ? tmp_18 : THROW_CCE();
      }
      tmp_14 = tmp_17;
    }
    var tmp_19 = tmp_14;
    var tmp_20 = dbool(this, i.boolFlag);
    var tmp8_elvis_lhs = dstr(this, i.text);
    var intent = new PlayerIntent(VOID, tmp_0, tmp_1, VOID, VOID, tmp_2, tmp_3, tmp_4, tmp_5, tmp_6, tmp_7, tmp_13, tmp_19, tmp_20, tmp8_elvis_lhs == null ? '' : tmp8_elvis_lhs);
    r.wn_1.rj(intent, nowMs());
    return this.fullStateJson(roomId);
  };
  protoOf(WebEngineBridge).tickJson = function (roomId) {
    var r = room(this, roomId);
    r.wn_1.sj(nowMs());
    return this.fullStateJson(roomId);
  };
  protoOf(WebEngineBridge).botTickJson = function (roomId) {
    var r = room(this, roomId);
    var now = nowMs();
    var tmp = r.wn_1.gj();
    r.xn_1.tg(tmp, now, WebEngineBridge$botTickJson$lambda(r, now));
    r.wn_1.sj(now);
    return this.fullStateJson(roomId);
  };
  protoOf(WebEngineBridge).addBotJson = function (roomId, role) {
    var r = room(this, roomId);
    var tmp;
    if (role == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.contracts.contract' call
      // Inline function 'com.seekzone.app.web.WebEngineBridge.addBotJson.<anonymous>' call
      // Inline function 'kotlin.Result.getOrNull' call
      // Inline function 'kotlin.runCatching' call
      WebEngineBridge_getInstance();
      var tmp_0;
      try {
        // Inline function 'kotlin.Companion.success' call
        // Inline function 'com.seekzone.app.web.WebEngineBridge.addBotJson.<anonymous>.<anonymous>' call
        var value = valueOf_0(role);
        tmp_0 = _Result___init__impl__xyqfz8(value);
      } catch ($p) {
        var tmp_1;
        if ($p instanceof Error) {
          var e = $p;
          // Inline function 'kotlin.Companion.failure' call
          tmp_1 = _Result___init__impl__xyqfz8(createFailure(e));
        } else {
          throw $p;
        }
        tmp_0 = tmp_1;
      }
      var this_0 = tmp_0;
      var tmp_2;
      if (_Result___get_isFailure__impl__jpiriv(this_0)) {
        tmp_2 = null;
      } else {
        var tmp_3 = _Result___get_value__impl__bjfvqg(this_0);
        tmp_2 = (tmp_3 == null ? true : !(tmp_3 == null)) ? tmp_3 : THROW_CCE();
      }
      tmp = tmp_2;
    }
    var pr = tmp;
    r.wn_1.lj(pr);
    return this.fullStateJson(roomId);
  };
  protoOf(WebEngineBridge).startMatchJson = function (roomId) {
    var r = room(this, roomId);
    r.wn_1.qj(nowMs());
    return this.fullStateJson(roomId);
  };
  protoOf(WebEngineBridge).stateJsonFor = function (roomId) {
    return stateJson(this, room(this, roomId).wn_1.gj());
  };
  protoOf(WebEngineBridge).toLobby = function (roomId) {
    var r = room(this, roomId);
    r.wn_1.nj();
    return this.fullStateJson(roomId);
  };
  protoOf(WebEngineBridge).setMeetingPoint = function (roomId, lat, lon) {
    var r = room(this, roomId);
    r.wn_1.mj(lat, lon);
    return this.fullStateJson(roomId);
  };
  protoOf(WebEngineBridge).recordJson = function (roomId) {
    var rec = room(this, roomId).wn_1.qk();
    var tmp = JSON;
    var tmp_0 = to('matchId', rec.an_1);
    var tmp_1 = to('zoneCode', rec.bn_1);
    var tmp_2 = to('winnerTitle', rec.kn_1);
    var tmp_3 = to('winnerSubtitle', rec.ln_1);
    var tmp_4 = to('mvpSummary', rec.mn_1);
    var tmp_5 = to('playedAt', rec.dn_1.a6());
    var tmp_6 = to('durationMs', rec.en_1.a6());
    // Inline function 'kotlin.collections.map' call
    var this_0 = rec.nn_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var tmp0_iterator = this_0.n();
    while (tmp0_iterator.o()) {
      var item = tmp0_iterator.p();
      // Inline function 'com.seekzone.app.web.WebEngineBridge.recordJson.<anonymous>' call
      var tmp$ret$0 = playerJson(WebEngineBridge_getInstance(), item);
      destination.k(tmp$ret$0);
    }
    var tmp_7 = to('players', destination);
    // Inline function 'kotlin.collections.map' call
    var this_1 = rec.pn_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var tmp0_iterator_0 = this_1.n();
    while (tmp0_iterator_0.o()) {
      var item_0 = tmp0_iterator_0.p();
      // Inline function 'com.seekzone.app.web.WebEngineBridge.recordJson.<anonymous>' call
      var tmp$ret$3 = json([to('timestampOffsetMs', item_0.mm_1.a6()), to('kind', item_0.nm_1), to('actorName', item_0.om_1), to('targetName', item_0.pm_1), to('lat', item_0.qm_1), to('lon', item_0.rm_1), to('description', item_0.tm_1)]);
      destination_0.k(tmp$ret$3);
    }
    var tmp_8 = to('events', destination_0);
    // Inline function 'kotlin.collections.map' call
    var this_2 = rec.on_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
    var tmp0_iterator_1 = this_2.n();
    while (tmp0_iterator_1.o()) {
      var item_1 = tmp0_iterator_1.p();
      // Inline function 'com.seekzone.app.web.WebEngineBridge.recordJson.<anonymous>' call
      var tmp$ret$6 = json([to('timestampOffsetMs', item_1.fm_1.a6()), to('playerId', item_1.gm_1), to('lat', item_1.hm_1), to('lon', item_1.im_1), to('role', item_1.jm_1.u5_1), to('isAlive', item_1.km_1), to('isFrozen', item_1.lm_1)]);
      destination_1.k(tmp$ret$6);
    }
    return tmp.stringify(json([tmp_0, tmp_1, tmp_2, tmp_3, tmp_4, tmp_5, tmp_6, tmp_7, tmp_8, to('samples', destination_1)]));
  };
  protoOf(WebEngineBridge).removeRoom = function (roomId) {
    this.vn_1.y1(roomId);
    return 'ok';
  };
  protoOf(WebEngineBridge).setConfigJson = function (roomId, configJson) {
    var r = room(this, roomId);
    var tmp = JSON.parse(configJson);
    r.wn_1.kj(parseConfig(this, (tmp == null ? true : tmp) ? tmp : THROW_CCE()));
    return this.fullStateJson(roomId);
  };
  protoOf(WebEngineBridge).fullStateJson = function (roomId) {
    return JSON.stringify(stateObj(this, room(this, roomId).wn_1.gj()));
  };
  protoOf(WebEngineBridge).itemCatalogJson = function () {
    var tmp = JSON;
    // Inline function 'kotlin.collections.map' call
    var this_0 = get_entries();
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var tmp0_iterator = this_0.n();
    while (tmp0_iterator.o()) {
      var item = tmp0_iterator.p();
      // Inline function 'com.seekzone.app.web.WebEngineBridge.itemCatalogJson.<anonymous>' call
      var tmp$ret$0 = json([to('name', item.u5_1), to('side', item.rg_1.u5_1), to('cost', item.ng_1), to('dur', item.og_1), to('radius', item.qg_1), to('cd', item.pg_1)]);
      destination.k(tmp$ret$0);
    }
    return tmp.stringify(destination);
  };
  var WebEngineBridge_instance;
  function WebEngineBridge_getInstance() {
    if (WebEngineBridge_instance == null)
      new WebEngineBridge();
    return WebEngineBridge_instance;
  }
  function Room(engine, botAi) {
    this.wn_1 = engine;
    this.xn_1 = botAi;
  }
  function Companion_0() {
  }
  protoOf(Companion_0).jj = function () {
    var chars = '0123456789abcdef';
    var sb = StringBuilder_init_$Create$(32);
    // Inline function 'kotlin.repeat' call
    // Inline function 'kotlin.contracts.contract' call
    var inductionVariable = 0;
    if (inductionVariable < 32)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'com.seekzone.app.webcompat.Companion.randomUUID.<anonymous>' call
        sb.o4(charSequenceGet(chars, Default_getInstance().h5(16)));
      }
       while (inductionVariable < 32);
    return new JsUuid(sb.toString());
  };
  var Companion_instance_1;
  function Companion_getInstance_0() {
    return Companion_instance_1;
  }
  function JsUuid(value) {
    this.yn_1 = value;
  }
  protoOf(JsUuid).toString = function () {
    return this.yn_1;
  };
  function JMath() {
  }
  protoOf(JMath).sn = function (rad) {
    return rad * 180.0 / get_PI();
  };
  protoOf(JMath).rn = function (deg) {
    return deg * get_PI() / 180.0;
  };
  var JMath_instance;
  function JMath_getInstance() {
    return JMath_instance;
  }
  function nowMs() {
    return numberToLong(Date.now());
  }
  function fmt(format, args) {
    var sb = StringBuilder_init_$Create$_0();
    var i = 0;
    var ai = 0;
    while (i < format.length) {
      var c = charSequenceGet(format, i);
      if (c === _Char___init__impl__6a9atx(37) ? (i + 1 | 0) < format.length : false) {
        var j = i + 1 | 0;
        var spec = new StringBuilder('%');
        while (j < format.length ? contains('0-+ #.0123456789', charSequenceGet(format, j)) : false) {
          spec.o4(charSequenceGet(format, j));
          j = j + 1 | 0;
        }
        var conv = j < format.length ? charSequenceGet(format, j) : _Char___init__impl__6a9atx(32);
        var s = spec.toString();
        var tmp1 = ai;
        ai = tmp1 + 1 | 0;
        var arg = getOrNull_0(args, tmp1);
        sb.n4(renderSpec(s, conv, arg));
        i = j + 1 | 0;
      } else {
        sb.o4(c);
        i = i + 1 | 0;
      }
    }
    return sb.toString();
  }
  function renderSpec(spec, conv, arg) {
    if (arg == null)
      return 'null';
    if (conv === _Char___init__impl__6a9atx(102)) {
      // Inline function 'kotlin.text.filter' call
      // Inline function 'kotlin.text.filterTo' call
      var this_0 = substringAfterLast(spec, _Char___init__impl__6a9atx(46), '');
      var destination = StringBuilder_init_$Create$_0();
      var inductionVariable = 0;
      var last = charSequenceLength(this_0);
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var element = charSequenceGet(this_0, index);
          // Inline function 'com.seekzone.app.webcompat.renderSpec.<anonymous>' call
          if (isDigit(element)) {
            destination.o4(element);
          }
        }
         while (inductionVariable < last);
      var tmp$ret$2 = destination.toString();
      var tmp0_elvis_lhs = toIntOrNull(tmp$ret$2);
      var prec = tmp0_elvis_lhs == null ? 6 : tmp0_elvis_lhs;
      var tmp1_safe_receiver = isNumber(arg) ? arg : null;
      var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : numberToDouble(tmp1_safe_receiver);
      var v = tmp2_elvis_lhs == null ? 0.0 : tmp2_elvis_lhs;
      return formatFixed(v, prec);
    }
    if (conv === _Char___init__impl__6a9atx(100) ? true : conv === _Char___init__impl__6a9atx(120)) {
      var tmp3_safe_receiver = isNumber(arg) ? arg : null;
      var tmp4_elvis_lhs = tmp3_safe_receiver == null ? null : numberToLong(tmp3_safe_receiver);
      var v_0 = tmp4_elvis_lhs == null ? new Long(0, 0) : tmp4_elvis_lhs;
      var s = v_0.toString();
      // Inline function 'kotlin.text.filter' call
      // Inline function 'kotlin.text.filterTo' call
      var this_1 = substringAfter(spec, _Char___init__impl__6a9atx(45));
      var destination_0 = StringBuilder_init_$Create$_0();
      var inductionVariable_0 = 0;
      var last_0 = charSequenceLength(this_1);
      if (inductionVariable_0 < last_0)
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var element_0 = charSequenceGet(this_1, index_0);
          // Inline function 'com.seekzone.app.webcompat.renderSpec.<anonymous>' call
          if (isDigit(element_0)) {
            destination_0.o4(element_0);
          }
        }
         while (inductionVariable_0 < last_0);
      var tmp$ret$5 = destination_0.toString();
      var width = toIntOrNull(tmp$ret$5);
      return (!(width == null) ? s.length < width : false) ? padStart(s, width, _Char___init__impl__6a9atx(48)) : s;
    }
    return toString(arg);
  }
  function formatFixed(v, prec) {
    // Inline function 'kotlin.math.pow' call
    var pow10 = Math.pow(10.0, prec);
    var r = round(v * pow10) / pow10;
    var str = r.toString();
    var withDot = contains(str, _Char___init__impl__6a9atx(46)) ? str : str + '.0';
    var intPart = removePrefix(substringBefore(withDot, _Char___init__impl__6a9atx(46)), '-');
    // Inline function 'kotlin.text.filter' call
    // Inline function 'kotlin.text.filterTo' call
    var this_0 = substringAfter(withDot, _Char___init__impl__6a9atx(46));
    var destination = StringBuilder_init_$Create$_0();
    var inductionVariable = 0;
    var last = charSequenceLength(this_0);
    if (inductionVariable < last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var element = charSequenceGet(this_0, index);
        // Inline function 'com.seekzone.app.webcompat.formatFixed.<anonymous>' call
        if (isDigit(element)) {
          destination.o4(element);
        }
      }
       while (inductionVariable < last);
    var fracAll = destination.toString();
    var frac = fracAll.length >= prec ? take(fracAll, prec) : fracAll + repeat('0', prec - fracAll.length | 0);
    var tmp;
    if (r < 0.0) {
      var tmp_0;
      if (intPart === '0') {
        var tmp$ret$5;
        $l$block: {
          // Inline function 'kotlin.text.all' call
          var inductionVariable_0 = 0;
          while (inductionVariable_0 < charSequenceLength(frac)) {
            var element_0 = charSequenceGet(frac, inductionVariable_0);
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            // Inline function 'com.seekzone.app.webcompat.formatFixed.<anonymous>' call
            if (!(element_0 === _Char___init__impl__6a9atx(48))) {
              tmp$ret$5 = false;
              break $l$block;
            }
          }
          tmp$ret$5 = true;
        }
        tmp_0 = tmp$ret$5;
      } else {
        tmp_0 = false;
      }
      tmp = !tmp_0;
    } else {
      tmp = false;
    }
    var neg = tmp;
    return (neg ? '-' : '') + intPart + '.' + frac;
  }
  //region block: init
  Companion_instance_0 = new Companion();
  GeoMath_instance = new GeoMath();
  Companion_instance_1 = new Companion_0();
  JMath_instance = new JMath();
  //endregion
  //region block: exports
  function $jsExportAll$(_) {
    var $com = _.com || (_.com = {});
    var $com$seekzone = $com.seekzone || ($com.seekzone = {});
    var $com$seekzone$app = $com$seekzone.app || ($com$seekzone.app = {});
    var $com$seekzone$app$web = $com$seekzone$app.web || ($com$seekzone$app.web = {});
    defineProp($com$seekzone$app$web, 'WebEngineBridge', WebEngineBridge_getInstance);
  }
  $jsExportAll$(_);
  //endregion
  return _;
}));

//# sourceMappingURL=SeekZone-webengine.js.map
