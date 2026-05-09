System.register("chunks:///_virtual/LinkGameBoard.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './MainMenuController.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createForOfIteratorHelperLoose, _asyncToGenerator, _regeneratorRuntime, cclegacy, _decorator, Prefab, Node, Color, Vec3, director, Layout, Label, UITransform, UIOpacity, Graphics, tween, Sprite, Component, Size, Button, resources, AnimationClip, Animation, Tween, instantiate, Mask, ProgressBar, SpriteFrame, Widget, AudioSource, sys, AudioClip, MainMenuController;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
      _asyncToGenerator = module.asyncToGenerator;
      _regeneratorRuntime = module.regeneratorRuntime;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Prefab = module.Prefab;
      Node = module.Node;
      Color = module.Color;
      Vec3 = module.Vec3;
      director = module.director;
      Layout = module.Layout;
      Label = module.Label;
      UITransform = module.UITransform;
      UIOpacity = module.UIOpacity;
      Graphics = module.Graphics;
      tween = module.tween;
      Sprite = module.Sprite;
      Component = module.Component;
      Size = module.Size;
      Button = module.Button;
      resources = module.resources;
      AnimationClip = module.AnimationClip;
      Animation = module.Animation;
      Tween = module.Tween;
      instantiate = module.instantiate;
      Mask = module.Mask;
      ProgressBar = module.ProgressBar;
      SpriteFrame = module.SpriteFrame;
      Widget = module.Widget;
      AudioSource = module.AudioSource;
      sys = module.sys;
      AudioClip = module.AudioClip;
    }, function (module) {
      MainMenuController = module.MainMenuController;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _descriptor10, _descriptor11, _descriptor12, _descriptor13, _descriptor14, _descriptor15, _descriptor16, _descriptor17, _descriptor18, _descriptor19, _descriptor20, _descriptor21, _descriptor22, _descriptor23, _descriptor24, _descriptor25, _descriptor26, _descriptor27, _descriptor28, _descriptor29, _descriptor30, _descriptor31, _descriptor32, _descriptor33, _descriptor34, _descriptor35, _descriptor36, _descriptor37, _descriptor38, _descriptor39, _descriptor40;
      cclegacy._RF.push({}, "43370heZRhGdaMadznxY2qR", "LinkGameBoard", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var FIXED_TILE_WIDTH = 70;
      var FIXED_TILE_HEIGHT = 77;
      var FIXED_SPACING_Y = -7;
      var LinkGameBoard = exports('LinkGameBoard', (_dec = ccclass('LinkGameBoard'), _dec2 = property(Prefab), _dec3 = property([Node]), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(LinkGameBoard, _Component);
        function LinkGameBoard() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "blockPrefab", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "blockPrefabPath", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "backPrefabPath", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "coinPrefabPath", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "blockClearPrefabPath", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "iceBlockPrefabPath", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "obstaclePrefabPath", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "minePrefabPath", _descriptor8, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "blackPrefabPath", _descriptor9, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "cardsPath", _descriptor10, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "musicPath", _descriptor11, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "columns", _descriptor12, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "rows", _descriptor13, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "typeCount", _descriptor14, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "tileWidth", _descriptor15, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "tileHeight", _descriptor16, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "iceOverlayOffsetY", _descriptor17, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "iconMaxWidth", _descriptor18, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "iconMaxHeight", _descriptor19, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "selectedIconScale", _descriptor20, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "doubleClickInterval", _descriptor21, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "maxLives", _descriptor22, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "lifeNodes", _descriptor23, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "sfxVolume", _descriptor24, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "sfxVolumeBoost", _descriptor25, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "removeSfxVolumeBoost", _descriptor26, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "bgmVolume", _descriptor27, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "vibrationEnabled", _descriptor28, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "levelId", _descriptor29, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "levelTitle", _descriptor30, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "levelIntroText", _descriptor31, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "showLevelIntro", _descriptor32, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "enableUpwardGravity", _descriptor33, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "enableSpotlight", _descriptor34, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "spotlightBaseRadius", _descriptor35, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "spotlightGrowthPerPair", _descriptor36, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "mobileBoardTargetWidth", _descriptor37, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "mobileBoardMaxHeight", _descriptor38, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "mobileBoardMaxCellWidth", _descriptor39, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "maxSfxVolumeScale", _descriptor40, _assertThisInitialized(_this));
          _this.normalColor = new Color(255, 255, 255, 255);
          _this.selectedColor = new Color(255, 244, 132, 255);
          _this.selectedBgColor = new Color(188, 255, 210, 255);
          _this.mismatchColor = new Color(255, 124, 124, 255);
          _this.clearColor = new Color(150, 255, 180, 255);
          _this.linkLineColor = new Color(255, 218, 42, 240);
          _this.removeSfxFallbacks = ['消除声音', 'clear'];
          _this.wrongSfxNames = ['wrong', 'shout'];
          _this.enterSfxName = '出现方块';
          _this.enterBounceSfxName = '出现的方块跳动';
          _this.clickSfxName = '点击方块';
          _this.linkSfxName = '激光 (3)';
          _this.coinDropSfxName = '金币';
          _this.coinCollectSfxName = '轻轻的当';
          _this.iceClickSfxName = 'ice';
          _this.iceBreakSfxName = 'icebroke';
          _this.level1Area = {
            rowStart: 4,
            colStart: 2,
            rows: 4,
            cols: 4
          };
          _this.level2Area = {
            rowStart: 3,
            colStart: 1,
            rows: 6,
            cols: 6
          };
          _this.level1StagePairTargets = [3, 4, 6, 8];
          _this.level1MaskSize = {
            width: 720,
            height: 980
          };
          _this.bgmEnabledStorageKey = 'mangdao.bgmEnabled';
          _this.sfxEnabledStorageKey = 'mangdao.sfxEnabled';
          _this.vibrationEnabledStorageKey = 'mangdao.vibrationEnabled';
          _this.loudTileSfxNames = new Set(['tree', 'snow', 'barrel', 'stone', 'water', 'electric pole', 'branch', 'rope', 'manhole', 'pushcar', '碰撞', 'collision']);
          _this.eagerSfxNames = ['点击方块', '激光 (3)', '碰撞', 'tree', 'snow', 'barrel', 'stone', 'water', 'electric pole', 'branch', 'rope', 'manhole', 'pushcar', 'boom', '使用洗牌道具', '使用提示道具', '碎石', '机械链条音'];
          _this.cardFrames = [];
          _this.tiles = [];
          _this.grid = [];
          _this.lineLayer = null;
          _this.lineGraphics = null;
          _this.particleLayer = null;
          _this.particleGraphics = null;
          _this.clearParticles = [];
          _this.audioSource = null;
          _this.sfxAudioSource = null;
          _this.linkAudioSource = null;
          _this.conveyorAudioSource = null;
          _this.conveyorDecorAnimation = null;
          _this.conveyorDecorClipName = null;
          _this.conveyorDecorPlayhead = 0;
          _this.conveyorDecorStarted = false;
          _this.audioClips = new Map();
          _this.missingAudio = new Set();
          _this.selectedTile = null;
          _this.inputLocked = false;
          _this.currentLives = 0;
          _this.lastTouchedTile = null;
          _this.lastTouchTime = 0;
          _this.popupInputLock = false;
          _this.toolUiReady = false;
          _this.toolActionRunning = false;
          _this.activeToolPopup = null;
          _this.hintPopup = null;
          _this.shufflePopup = null;
          _this.brokePopup = null;
          _this.winPopup = null;
          _this.losePopup = null;
          _this.diePopup = null;
          _this.deadPopup = null;
          _this.deadProgressLabel = null;
          _this.resultUiReady = false;
          _this.buttonInteractableCache = new Map();
          _this.activeBlockingPopup = null;
          _this.activeHintMatch = null;
          _this.hintBgColorCache = new Map();
          _this.clearedPairCount = 0;
          _this.progressTotalPairs = 0;
          _this.levelIntroNode = null;
          _this.level1PairPlan = [];
          _this.level2PairPlan = [];
          _this.level2LitCells = new Set();
          _this.darkArcCells = new Set();
          _this.darkArcTileNodes = new Set();
          _this.darkMaskCells = new Set();
          _this.darkMaskTileNodes = new Set();
          _this.darkMaskOverlayNodes = new Map();
          _this.darkMaskCooldownUntil = new Map();
          _this.darkMaskAnimatingNodes = new Set();
          _this.frozenTileNodes = new Set();
          _this.obstacleCells = new Set();
          _this.obstacleTileNodes = new Set();
          _this.mineTileNodes = new Set();
          _this.explodedMineTileNodes = new Set();
          _this.boardSlotPositions = [];
          _this.mineIntroCountOverride = null;
          _this.iceBlockPrefab = null;
          _this.obstaclePrefab = null;
          _this.minePrefab = null;
          _this.blackPrefab = null;
          _this.iceBlockSpriteFrame = null;
          _this.level1RevealIndex = 0;
          _this.level1FogBands = [];
          _this.level2FogBands = [];
          _this.level1GuideLayer = null;
          _this.level1GuideRingNode = null;
          _this.level1GuideRingGraphics = null;
          _this.level1GuideLabelNode = null;
          _this.level1GuideLabel = null;
          _this.level1FogRadiusProgress = 0;
          _this.level1FogRadiusTarget = 0;
          _this.level2BackSpriteFrame = null;
          _this.coinPrefab = null;
          _this.blockClearPrefab = null;
          _this.coinsRoot = null;
          _this.coinsNumberLabel = null;
          _this.coinCount = 0;
          _this.levelEarnedCoins = 0;
          _this.levelCoinsCommitted = false;
          _this.coinDropPairIndexes = new Set();
          _this.deadlockRescueMode = false;
          _this.level1ProgressRoot = null;
          _this.level1ProgressBar = null;
          _this.level1ProgressFillNode = null;
          _this.level1ProgressHero = null;
          _this.level1ProgressNumber = null;
          _this.level1ProgressLabel = null;
          _this.level1ProgressInitialized = false;
          _this.level1ProgressTrackStartX = 0;
          _this.level1ProgressTrackLength = 0;
          _this.level1ProgressHeroOffsetX = 0;
          _this.level1ProgressNumberOffsetX = 0;
          _this.level1ProgressHeroBaseY = 0;
          _this.level1ProgressNumberBaseY = 0;
          _this.level1ProgressHeroBaseScale = new Vec3(1, 1, 1);
          _this.level1ProgressHeroAnimation = null;
          _this.level1ProgressHeroIdleAnimName = 'stop.anim';
          _this.level1ProgressHeroMoveAnimName = 'progress2.anim';
          _this.level1ProgressHeroCurrentAnim = '';
          _this.levelAnimationClipCache = new Map();
          _this.level1ProgressHeroAnimRequestId = 0;
          _this.bgmEnabled = true;
          _this.sfxEnabled = true;
          _this.pausePanelOpen = false;
          _this.boardMotionMode = 'none';
          _this.iceBreakClip = null;
          _this.pauseFallbackBound = false;
          return _this;
        }
        var _proto = LinkGameBoard.prototype;
        _proto.onLoad = function onLoad() {
          this.saveCurrentSceneLevel();
          this.primeCoinsDisplay();
          this.resetConveyorDecorState();
          this.stopConveyorDecorAnimation();
        };
        _proto.start = function start() {
          var _this2 = this;
          this.applyLevelDefaults();
          this.loadAudioSettings();
          director.preloadScene('Main');
          this.setupLevelHeader();
          var layout = this.node.getComponent(Layout);
          if (layout) {
            layout.enabled = true;
          }
          this.initializeLives();
          this.ensureAudioSource();
          this.ensureSfxAudioSource();
          this.preloadCommonSfxClips();
          this.scheduleOnce(function () {
            return _this2.playBgm();
          }, 0.8);
          this.setupToolPopups();
          this.setupResultPopups();
          this.setupPauseEntryBinding();
          this.showLevelIntroTip();
          this.resetConveyorDecorState();
          this.stopConveyorDecorAnimation();
          this.scheduleOnce(function () {
            return _this2.preloadLevelAnimationClips();
          }, 0.2);
          void this.buildBoard();
        };
        _proto.update = function update(deltaTime) {
          this.updateClearParticles(deltaTime);
          this.updateLevel1FogAnimation(deltaTime);
        };
        _proto.applyLevelDefaults = function applyLevelDefaults() {
          this.boardMotionMode = 'none';
          if (this.levelId === 1) {
            this.columns = 8;
            this.rows = 13;
            this.typeCount = this.typeCount > 0 ? this.typeCount : 17;
            this.enableUpwardGravity = false;
            this.enableSpotlight = false;
            this.levelTitle = this.levelTitle || '第 1 关';
            this.levelIntroText = this.levelIntroText || '从中间开始清理盲道障碍';
            this.showLevelIntro = true;
            return;
          }
          if (this.levelId === 2) {
            this.columns = 8;
            this.rows = 13;
            this.typeCount = this.typeCount > 0 ? this.typeCount : 17;
            this.enableUpwardGravity = false;
            this.enableSpotlight = false;
            this.levelTitle = this.levelTitle || '第 2 关';
            this.levelIntroText = this.levelIntroText || '消除灯光内砖块';
            this.showLevelIntro = true;
            return;
          }
          if (this.levelId === 3) {
            this.columns = 8;
            this.rows = 8;
            this.typeCount = this.typeCount > 0 ? this.typeCount : 16;
            this.enableUpwardGravity = false;
            this.enableSpotlight = true;
            this.spotlightBaseRadius = 3;
            this.spotlightGrowthPerPair = 0.5;
            this.levelTitle = this.levelTitle || '第 3 关';
            this.levelIntroText = this.levelIntroText || '跟随灯光范围逐步清除障碍';
            this.showLevelIntro = true;
            return;
          }
          if (this.levelId === 4) {
            this.columns = 8;
            this.rows = 13;
            this.typeCount = this.typeCount > 0 ? this.typeCount : 20;
            this.enableUpwardGravity = false;
            this.enableSpotlight = true;
            this.spotlightBaseRadius = 4;
            this.spotlightGrowthPerPair = 0.5;
            this.levelTitle = this.levelTitle || '第 4 关';
            this.levelIntroText = this.levelIntroText || '在灯光范围内逐步清理障碍';
            this.showLevelIntro = true;
            return;
          }
          if (this.levelId === 5) {
            this.columns = 8;
            this.rows = 13;
            this.typeCount = this.typeCount > 0 ? this.typeCount : 24;
            this.enableUpwardGravity = false;
            this.enableSpotlight = true;
            this.spotlightBaseRadius = 6;
            this.spotlightGrowthPerPair = 0.5;
            this.levelTitle = this.levelTitle || '第 5 关';
            this.levelIntroText = this.levelIntroText || '在更大的灯光范围内清理障碍';
            this.showLevelIntro = true;
            return;
          }
          if (this.levelId === 6) {
            this.columns = 8;
            this.rows = 14;
            this.typeCount = this.typeCount > 0 ? this.typeCount : 27;
            this.enableUpwardGravity = true;
            this.enableSpotlight = true;
            this.spotlightBaseRadius = 7;
            this.spotlightGrowthPerPair = 0.5;
            this.boardMotionMode = 'up';
            this.levelTitle = this.levelTitle || '第 6 关';
            this.levelIntroText = this.levelIntroText || '砖块消除会向上移动';
            this.showLevelIntro = true;
            return;
          }
          if (this.levelId >= 7) {
            this.columns = 8;
            this.rows = 14;
            this.typeCount = this.typeCount > 0 ? this.typeCount : 27;
            this.enableUpwardGravity = false;
            this.enableSpotlight = false;
            this.spotlightBaseRadius = 0;
            this.spotlightGrowthPerPair = 0.5;
            this.boardMotionMode = this.resolveBoardMotionModeForLevel(this.levelId);
            this.levelTitle = this.levelTitle || "\u7B2C " + this.levelId + " \u5173";
            if (this.levelId === 11) {
              this.levelIntroText = this.levelIntroText || '消除暗格附近砖块，暗格会翻开，砖块向下移动';
            } else if (this.levelId === 12) {
              this.levelIntroText = this.levelIntroText || '消除暗格附近砖块，砖块会沿横线分离移动';
            } else if (this.levelId === 13) {
              this.levelIntroText = this.levelIntroText || '中间传送带会在每次消除后顺时针旋转';
            } else if (this.levelId === 14) {
              this.levelIntroText = this.levelIntroText || '更多暗格与传送带组合，观察旋转后再配对';
            } else if (this.levelId === 15) {
              this.levelIntroText = this.levelIntroText || '消除冰冻砖块四周障碍，冰块碎裂后才能清除';
            } else if (this.levelId === 16) {
              this.levelIntroText = this.levelIntroText || '更多冰冻砖块与暗格组合，先破冰再配对';
            } else if (this.levelId === 17) {
              this.levelIntroText = this.levelIntroText || '障碍会阻挡连线，消除后上下两侧分别移动';
            } else if (this.levelId === 18) {
              this.levelIntroText = this.levelIntroText || '整行障碍会阻挡连线，消除后上下两侧分别移动';
            } else if (this.levelId === 19) {
              this.levelIntroText = this.levelIntroText || '记住地雷出现的位置，提示消失后继续配对';
            } else if (this.levelId === 20) {
              this.levelIntroText = this.levelIntroText || '更多地雷会短暂出现，观察后完成清理';
            } else if (this.levelId === 21) {
              this.levelIntroText = this.levelIntroText || '点击黑暗砖块短暂照亮，记住类型后完成配对';
            } else if (this.levelId === 22) {
              this.levelIntroText = this.levelIntroText || '黑暗砖块更多，消除后砖块会整体向右移动';
            } else if (this.levelId === 23) {
              this.levelIntroText = this.levelIntroText || '中间传送带会在每次消除后顺时针旋转';
            } else if (this.levelId === 24) {
              this.levelIntroText = this.levelIntroText || '更多暗格与传送带组合，观察旋转后再配对';
            } else if (this.levelId === 25) {
              this.levelIntroText = this.levelIntroText || '消除冰冻砖块四周障碍，冰块碎裂后才能清除';
            } else if (this.levelId === 26) {
              this.levelIntroText = this.levelIntroText || '更多冰冻砖块与暗格组合，先破冰再配对';
            } else if (this.levelId === 27) {
              this.levelIntroText = this.levelIntroText || '障碍会阻挡连线，消除后上下两侧分别移动';
            } else if (this.levelId === 28) {
              this.levelIntroText = this.levelIntroText || '整行障碍会阻挡连线，消除后上下两侧分别移动';
            } else if (this.levelId === 29) {
              this.levelIntroText = this.levelIntroText || '记住地雷出现的位置，提示消失后继续配对';
            } else if (this.levelId === 30) {
              this.levelIntroText = this.levelIntroText || '更多地雷会短暂出现，观察后完成清理';
            } else {
              this.levelIntroText = this.levelIntroText || '观察砖块移动方向完成消除';
            }
            this.showLevelIntro = true;
          }
        };
        _proto.resolveBoardMotionModeForLevel = function resolveBoardMotionModeForLevel(levelId) {
          switch (levelId) {
            case 7:
              return 'splitVertical';
            case 8:
              return 'splitHorizontal';
            case 9:
              return 'gatherVertical';
            case 10:
              return 'gatherHorizontal';
            case 11:
              return 'down';
            case 12:
              return 'splitHorizontal';
            case 16:
            case 26:
              return 'down';
            case 17:
            case 18:
            case 27:
            case 28:
              return 'splitHorizontal';
            case 22:
              return 'right';
            default:
              return 'none';
          }
        };
        _proto.setupLevelHeader = function setupLevelHeader() {
          var labelNode = this.findNodeByName(this.node.scene, 'LevelLabel');
          var label = labelNode == null ? void 0 : labelNode.getComponent(Label);
          if (!label) {
            return;
          }
          label.string = this.levelTitle || "\u7B2C " + this.levelId + " \u5173";
        };
        _proto.showLevelIntroTip = function showLevelIntroTip() {
          var _this$levelIntroNode,
            _this3 = this;
          if (!this.showLevelIntro || !this.levelIntroText) {
            return;
          }
          var parent = this.node.parent;
          if (!parent) {
            return;
          }
          (_this$levelIntroNode = this.levelIntroNode) == null || _this$levelIntroNode.destroy();
          var overlay = new Node('LevelIntroTip');
          parent.addChild(overlay);
          overlay.setSiblingIndex(parent.children.length - 1);
          overlay.addComponent(UITransform).setContentSize(520, 150);
          overlay.setPosition(0, 0, 0);
          var opacity = overlay.addComponent(UIOpacity);
          opacity.opacity = 0;
          var graphics = overlay.addComponent(Graphics);
          graphics.fillColor = new Color(20, 24, 24, 210);
          graphics.roundRect(-260, -75, 520, 150, 22);
          graphics.fill();
          graphics.strokeColor = new Color(255, 223, 94, 235);
          graphics.lineWidth = 4;
          graphics.roundRect(-260, -75, 520, 150, 22);
          graphics.stroke();
          var textNode = new Node('Text');
          overlay.addChild(textNode);
          textNode.addComponent(UITransform).setContentSize(460, 82);
          textNode.setPosition(0, 0, 0);
          var label = textNode.addComponent(Label);
          label.string = this.levelIntroText;
          label.fontSize = 34;
          label.lineHeight = 42;
          label.color = new Color(255, 248, 216, 255);
          label.horizontalAlign = Label.HorizontalAlign.CENTER;
          label.verticalAlign = Label.VerticalAlign.CENTER;
          label.enableWrapText = true;
          this.levelIntroNode = overlay;
          tween(opacity).to(0.18, {
            opacity: 255
          }).delay(1.45).to(0.2, {
            opacity: 0
          }).call(function () {
            overlay.destroy();
            if (_this3.levelIntroNode === overlay) {
              _this3.levelIntroNode = null;
            }
          }).start();
        };
        _proto.buildBoard = /*#__PURE__*/function () {
          var _buildBoard = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
            var _this4 = this;
            var _yield$Promise$all, prefab, frames, backFrame, coinPrefab, blockClearPrefab, iceBlockPrefab, obstaclePrefab, minePrefab, blackPrefab, iceBreakClip, layout, deck;
            return _regeneratorRuntime().wrap(function _callee$(_context) {
              while (1) switch (_context.prev = _context.next) {
                case 0:
                  this.applyLevelDefaults();
                  this.configureBoardLayoutForCurrentLevel();
                  this.resetConveyorDecorState();
                  this.stopConveyorDecorAnimation();
                  this.inputLocked = true;
                  this.selectedTile = null;
                  this.clearedPairCount = 0;
                  this.mineTileNodes.clear();
                  this.explodedMineTileNodes.clear();
                  this.progressTotalPairs = 0;
                  this.closeAllBlockingPopups(true);
                  this.clearGeneratedTiles();
                  this.ensureLevel1ProgressUI();
                  this.updateLevel1ProgressUI(false);
                  _context.prev = 14;
                  _context.next = 17;
                  return Promise.all([this.resolveBlockPrefab(), this.loadCardFrames(), this.resolveBackSpriteFrame(), this.resolveOptionalPrefab(this.coinPrefabPath), this.resolveOptionalPrefab(this.blockClearPrefabPath), this.isIceLevel() ? this.resolveOptionalPrefab(this.iceBlockPrefabPath) : Promise.resolve(null), this.isObstacleLevel() ? this.resolveOptionalPrefab(this.obstaclePrefabPath) : Promise.resolve(null), this.isMineLevel() ? this.resolveOptionalPrefab(this.minePrefabPath) : Promise.resolve(null), this.isDarkMaskLevel() ? this.resolveOptionalPrefab(this.blackPrefabPath) : Promise.resolve(null), this.resolveIceBreakClip()]);
                case 17:
                  _yield$Promise$all = _context.sent;
                  prefab = _yield$Promise$all[0];
                  frames = _yield$Promise$all[1];
                  backFrame = _yield$Promise$all[2];
                  coinPrefab = _yield$Promise$all[3];
                  blockClearPrefab = _yield$Promise$all[4];
                  iceBlockPrefab = _yield$Promise$all[5];
                  obstaclePrefab = _yield$Promise$all[6];
                  minePrefab = _yield$Promise$all[7];
                  blackPrefab = _yield$Promise$all[8];
                  iceBreakClip = _yield$Promise$all[9];
                  this.blockPrefab = prefab;
                  this.cardFrames = frames;
                  this.level2BackSpriteFrame = backFrame;
                  this.coinPrefab = coinPrefab;
                  this.blockClearPrefab = blockClearPrefab;
                  this.iceBlockPrefab = iceBlockPrefab;
                  this.obstaclePrefab = obstaclePrefab;
                  this.minePrefab = minePrefab;
                  this.blackPrefab = blackPrefab;
                  this.iceBreakClip = iceBreakClip;
                  this.typeCount = this.typeCount > 0 ? Math.min(this.typeCount, frames.length) : frames.length;
                  layout = this.node.getComponent(Layout);
                  if (layout) {
                    layout.enabled = true;
                  }
                  deck = this.createDeck();
                  this.createTiles(deck);
                  this.setupLevelBoardState();
                  this.progressTotalPairs = this.resolveProgressTotalPairs();
                  this.setupCoinDropsForLevel();
                  layout == null || layout.updateLayout();
                  if (layout) {
                    layout.enabled = false;
                  }
                  this.updateLevel1ProgressUI(false);
                  this.updateSpotlightState();
                  this.playEnterAnimation(function () {
                    var finishReady = function finishReady() {
                      _this4.inputLocked = false;
                      if (!_this4.hasAnyAvailableMatch()) {
                        if (_this4.levelId <= 3) {
                          _this4.recoverEarlyLevelDeadlock();
                        } else {
                          _this4.showDeadPopup();
                        }
                      }
                    };
                    if (_this4.isMineLevel()) {
                      _this4.playMineIntro(finishReady);
                      return;
                    }
                    finishReady();
                  });
                  _context.next = 57;
                  break;
                case 53:
                  _context.prev = 53;
                  _context.t0 = _context["catch"](14);
                  console.error('[LinkGameBoard] Failed to build board:', _context.t0);
                  this.inputLocked = false;
                case 57:
                case "end":
                  return _context.stop();
              }
            }, _callee, this, [[14, 53]]);
          }));
          function buildBoard() {
            return _buildBoard.apply(this, arguments);
          }
          return buildBoard;
        }();
        _proto.restartBoard = function restartBoard() {
          this.initializeLives();
          void this.buildBoard();
        };
        _proto.setPaused = function setPaused(paused) {
          this.pausePanelOpen = paused;
          this.clearLinkLine();
        };
        _proto.isPaused = function isPaused() {
          return this.pausePanelOpen;
        };
        _proto.isBgmEnabled = function isBgmEnabled() {
          return this.bgmEnabled;
        };
        _proto.isSfxEnabled = function isSfxEnabled() {
          return this.sfxEnabled;
        };
        _proto.isVibrationEnabled = function isVibrationEnabled() {
          return this.vibrationEnabled;
        };
        _proto.setBgmEnabled = function setBgmEnabled(enabled) {
          this.bgmEnabled = enabled;
          this.persistBooleanSetting(this.bgmEnabledStorageKey, enabled);
          MainMenuController.setSharedBgmEnabled(enabled, this.bgmVolume);
          if (enabled) {
            this.playBgm();
          }
        };
        _proto.setSfxEnabled = function setSfxEnabled(enabled) {
          this.sfxEnabled = enabled;
          this.persistBooleanSetting(this.sfxEnabledStorageKey, enabled);
          if (!enabled) {
            this.stopConveyorChainSfx();
          }
        };
        _proto.setVibrationEnabled = function setVibrationEnabled(enabled) {
          this.vibrationEnabled = enabled;
          this.persistBooleanSetting(this.vibrationEnabledStorageKey, enabled);
        };
        _proto.triggerVibration = function triggerVibration(duration) {
          var _bridge$navigator$vib, _bridge$navigator, _ref, _bridge$wx;
          if (duration === void 0) {
            duration = 35;
          }
          if (!this.vibrationEnabled) {
            return;
          }
          var pattern = Array.isArray(duration) ? duration : Math.max(15, duration);
          var bridge = globalThis;
          var vibrated = (_bridge$navigator$vib = (_bridge$navigator = bridge.navigator) == null || _bridge$navigator.vibrate == null ? void 0 : _bridge$navigator.vibrate(pattern)) != null ? _bridge$navigator$vib : false;
          if (vibrated) {
            return;
          }
          var singleDuration = Array.isArray(duration) ? Math.max.apply(Math, duration) : duration;
          var miniGameApi = (_ref = (_bridge$wx = bridge.wx) != null ? _bridge$wx : bridge.tt) != null ? _ref : bridge.qg;
          if (singleDuration >= 80 && miniGameApi != null && miniGameApi.vibrateLong) {
            miniGameApi.vibrateLong({});
            return;
          }
          miniGameApi == null || miniGameApi.vibrateShort == null || miniGameApi.vibrateShort({
            type: singleDuration >= 35 ? 'medium' : 'light'
          });
        };
        _proto.shuffleRemainingTiles = function shuffleRemainingTiles() {
          this.shuffleRemainingTilesInternal(false);
        };
        _proto.shuffleRemainingTilesInternal = function shuffleRemainingTilesInternal(easierRescue) {
          var _this5 = this;
          var nonObstacleTiles = this.tiles.filter(function (tile) {
            return !tile.removed && !_this5.isObstacleTile(tile);
          });
          var explodedMineTiles = nonObstacleTiles.filter(function (tile) {
            return _this5.explodedMineTileNodes.has(tile.node);
          });
          var activeTiles = nonObstacleTiles.filter(function (tile) {
            return !_this5.explodedMineTileNodes.has(tile.node);
          });
          if (activeTiles.length <= 2) {
            return this.hasAnyAvailableMatch();
          }
          this.stopPersistentHint(true);
          if (this.isMineLevel()) {
            var targetMineTotal = this.levelId === 19 || this.levelId === 29 ? 2 : 4;
            var explodedCount = explodedMineTiles.length;
            var maxIntro = Math.max(0, activeTiles.length);
            var introCount = Math.max(0, Math.min(maxIntro, targetMineTotal - explodedCount));
            var nonMineCount = nonObstacleTiles.length - explodedCount - introCount;
            if (nonMineCount % 2 !== 0) {
              if (introCount < maxIntro) {
                introCount++;
              } else if (introCount > 0) {
                introCount--;
              }
              nonMineCount = nonObstacleTiles.length - explodedCount - introCount;
            }
            if (nonMineCount % 2 !== 0 && activeTiles.length > 0) {
              introCount = Math.min(maxIntro, introCount + 1);
            }
            this.mineIntroCountOverride = Math.max(0, Math.min(maxIntro, introCount));
            this.resetMineStatesAndVisuals(true);
          }
          var sourceTypeIds = activeTiles.map(function (tile) {
            return tile.typeId;
          });
          var typeIds = easierRescue ? this.createEasierRescueTypeIds(sourceTypeIds) : [].concat(sourceTypeIds);
          var maxAttempts = easierRescue ? 160 : 60;
          for (var attempt = 0; attempt < maxAttempts; attempt++) {
            if (easierRescue) {
              this.arrangeTypeIdsForEasyRescue(typeIds, attempt);
            } else {
              this.shuffle(typeIds);
            }
            for (var index = 0; index < activeTiles.length; index++) {
              this.applyTileType(activeTiles[index], typeIds[index]);
              if (this.isFrozenTile(activeTiles[index])) {
                this.updateFrozenTileVisual(activeTiles[index]);
              }
            }
            if (this.hasAnyAvailableMatch()) {
              this.updateSpotlightState();
              if (this.isMineLevel()) {
                this.inputLocked = true;
                this.playMineIntro(function () {
                  _this5.inputLocked = false;
                  _this5.updateSpotlightState();
                });
              }
              return true;
            }
          }
          this.updateSpotlightState();
          return this.hasAnyAvailableMatch();
        };
        _proto.setupToolPopups = function setupToolPopups() {
          var _this6 = this;
          if (this.toolUiReady) {
            return;
          }
          this.hintPopup = this.findNodeByName(this.node.scene, 'Hint');
          this.shufflePopup = this.findNodeByName(this.node.scene, 'Shuffle');
          this.brokePopup = this.findNodeByName(this.node.scene, 'Broke');
          this.hintPopup && (this.hintPopup.active = false);
          this.shufflePopup && (this.shufflePopup.active = false);
          this.brokePopup && (this.brokePopup.active = false);
          this.bindButtonTouch('HintBtn', function () {
            return _this6.openToolPopup('hint');
          });
          this.bindButtonTouch('ShuffleBtn', function () {
            return _this6.openToolPopup('shuffle');
          });
          this.bindButtonTouch('BrokeBtn', function () {
            return _this6.openToolPopup('broke');
          });
          this.bindPopupButtons(this.hintPopup, function () {
            return _this6.useHintToolAfterVideo();
          });
          this.bindPopupButtons(this.shufflePopup, function () {
            return _this6.useShuffleToolAfterVideo();
          });
          this.bindPopupButtons(this.brokePopup, function () {
            return _this6.useBrokeToolAfterVideo();
          });
          this.toolUiReady = true;
        };
        _proto.setupResultPopups = function setupResultPopups() {
          var _this$findNodeByName$,
            _this$findNodeByName,
            _this7 = this;
          if (this.resultUiReady) {
            return;
          }
          var scene = this.node.scene;
          if (!scene) {
            return;
          }
          this.winPopup = this.findNodeByName(scene, 'Win');
          this.losePopup = this.findNodeByName(scene, 'lose');
          this.diePopup = this.findNodeByName(scene, 'die');
          this.deadPopup = this.findNodeByName(scene, 'dead');
          this.deadProgressLabel = (_this$findNodeByName$ = (_this$findNodeByName = this.findNodeByName(this.deadPopup, 'progress')) == null ? void 0 : _this$findNodeByName.getComponent(Label)) != null ? _this$findNodeByName$ : null;
          this.closeAllResultPopups();
          this.bindTouchTarget(this.findNodeByName(this.winPopup, 'back'), function () {
            return _this7.loadMainScene();
          });
          this.bindTouchTarget(this.findNodeByName(this.winPopup, 'continue'), function () {
            return _this7.loadNextLevelScene();
          });
          this.bindTouchTarget(this.findNodeByName(this.winPopup, 'close'), function () {
            return _this7.closeAllBlockingPopups(true);
          });
          this.bindTouchTarget(this.findNodeByName(this.losePopup, 'back'), function () {
            return _this7.loadMainScene();
          });
          this.bindTouchTarget(this.findNodeByName(this.losePopup, 'again'), function () {
            return _this7.restartCurrentScene();
          });
          this.bindTouchTarget(this.findNodeByName(this.losePopup, 'close'), function () {
            return _this7.closeAllBlockingPopups(true);
          });
          this.bindTouchTarget(this.findNodeByName(this.diePopup, 'close'), function () {
            return _this7.showLosePopup();
          });
          this.bindTouchTarget(this.findNodeByName(this.diePopup, 'Vedio'), function () {
            return _this7.handleDiePopupVideo();
          });
          this.bindTouchTarget(this.findNodeByName(this.deadPopup, 'close'), function () {
            return _this7.showLosePopup();
          });
          this.bindTouchTarget(this.findNodeByName(this.deadPopup, 'Vedio'), function () {
            return _this7.handleDeadPopupVideo();
          });
          this.resultUiReady = true;
        };
        _proto.bindButtonTouch = function bindButtonTouch(nodeName, callback) {
          var _this8 = this;
          var buttonNode = this.findNodeByName(this.node.scene, nodeName);
          if (!buttonNode) {
            return;
          }
          buttonNode.off(Node.EventType.TOUCH_END);
          buttonNode.on(Node.EventType.TOUCH_END, function () {
            _this8.unlockWebAudioFromGesture();
            _this8.playUiClickSfx();
            callback();
          }, this);
        };
        _proto.bindTouchTarget = function bindTouchTarget(node, callback) {
          var _this9 = this;
          if (!node) {
            return;
          }
          node.off(Node.EventType.TOUCH_END);
          node.on(Node.EventType.TOUCH_END, function () {
            _this9.unlockWebAudioFromGesture();
            _this9.playUiClickSfx();
            callback();
          }, this);
        };
        _proto.bindPopupButtons = function bindPopupButtons(popup, onVideo) {
          var _this10 = this;
          if (!popup) {
            return;
          }
          this.bindTouchTarget(this.findNodeByName(popup, 'close'), function () {
            return _this10.closeToolPopup();
          });
          this.bindTouchTarget(this.findNodeByName(popup, 'Vedio'), function () {
            return _this10.playToolVideo(onVideo);
          });
        };
        _proto.setupPauseEntryBinding = function setupPauseEntryBinding() {
          var _this11 = this;
          var scene = this.node.scene;
          if (!scene) {
            return;
          }
          var pauseButtons = this.collectButtons(scene).filter(function (button) {
            var name = button.node.name.toLowerCase();
            return name.includes('pause');
          });
          for (var _iterator = _createForOfIteratorHelperLoose(pauseButtons), _step; !(_step = _iterator()).done;) {
            var button = _step.value;
            var buttonNode = button.node;
            buttonNode.off(Node.EventType.TOUCH_END);
            buttonNode.on(Node.EventType.TOUCH_END, function () {
              _this11.playUiClickSfx();
              _this11.openPausePanel();
            }, this);
          }
          var pauseNode = this.findPausePanelRoot(scene);
          if (pauseNode) {
            this.bindPauseFallbackControls(pauseNode);
          }
        };
        _proto.openPausePanel = function openPausePanel() {
          var scene = this.node.scene;
          var pausePanel = this.findPausePanelComponent(scene);
          if (pausePanel != null && pausePanel.openPanel) {
            pausePanel.openPanel();
            return;
          }
          var pauseNode = this.findPausePanelRoot(scene);
          if (!pauseNode) {
            return;
          }
          pauseNode.active = true;
          this.setPaused(true);
          this.bindPauseFallbackControls(pauseNode);
          this.syncPauseFallbackSwitchVisuals(pauseNode);
          this.setSceneButtonsLocked(true, pauseNode, true);
        };
        _proto.bindPauseFallbackControls = function bindPauseFallbackControls(pauseNode) {
          var _this12 = this;
          if (this.pauseFallbackBound) {
            return;
          }
          this.pauseFallbackBound = true;
          this.bindTouchTarget(this.findNodeByName(pauseNode, 'close'), function () {
            return _this12.closePauseFallback(pauseNode);
          });
          this.bindTouchTarget(this.findNodeByName(pauseNode, 'continue'), function () {
            return _this12.closePauseFallback(pauseNode);
          });
          this.bindTouchTarget(this.findNodeByName(pauseNode, 'shuffle'), function () {
            _this12.closePauseFallback(pauseNode);
            _this12.restartBoard();
          });
          this.bindTouchTarget(this.findNodeByName(pauseNode, 'home'), function () {
            _this12.closePauseFallback(pauseNode);
            _this12.loadMainScene();
          });
          this.bindPauseFallbackSwitch(pauseNode, ['MusicSwitch', 'musicSwitch'], function () {
            _this12.setBgmEnabled(!_this12.isBgmEnabled());
            _this12.syncPauseFallbackSwitchVisuals(pauseNode);
          });
          this.bindPauseFallbackSwitch(pauseNode, ['SoundSwitch', 'soundSwitch'], function () {
            _this12.setSfxEnabled(!_this12.isSfxEnabled());
            _this12.syncPauseFallbackSwitchVisuals(pauseNode);
          });
          this.bindPauseFallbackSwitch(pauseNode, ['VibrationSwitch', 'VabrationSwitch', 'vibrationSwitch'], function () {
            var next = !_this12.isVibrationEnabled();
            _this12.setVibrationEnabled(next);
            _this12.syncPauseFallbackSwitchVisuals(pauseNode);
            if (next) {
              _this12.triggerVibration(18);
            }
          });
        };
        _proto.closePauseFallback = function closePauseFallback(pauseNode) {
          pauseNode.active = false;
          this.setPaused(false);
          this.popupInputLock = false;
          this.setSceneButtonsLocked(false, null);
        };
        _proto.bindPauseFallbackSwitch = function bindPauseFallbackSwitch(pauseNode, names, callback) {
          var _this13 = this;
          for (var _iterator2 = _createForOfIteratorHelperLoose(names), _step2; !(_step2 = _iterator2()).done;) {
            var name = _step2.value;
            var node = this.findNodeByName(pauseNode, name);
            if (!node) {
              continue;
            }
            node.off(Node.EventType.TOUCH_END);
            node.on(Node.EventType.TOUCH_END, function () {
              _this13.playUiClickSfx();
              callback();
            }, this);
            return;
          }
        };
        _proto.syncPauseFallbackSwitchVisuals = function syncPauseFallbackSwitchVisuals(pauseNode) {
          var _this$findNodeByName2, _this$findNodeByName3, _ref2, _this$findNodeByName4;
          this.refreshPauseFallbackSwitchVisual((_this$findNodeByName2 = this.findNodeByName(pauseNode, 'MusicSwitch')) != null ? _this$findNodeByName2 : this.findNodeByName(pauseNode, 'musicSwitch'), this.isBgmEnabled());
          this.refreshPauseFallbackSwitchVisual((_this$findNodeByName3 = this.findNodeByName(pauseNode, 'SoundSwitch')) != null ? _this$findNodeByName3 : this.findNodeByName(pauseNode, 'soundSwitch'), this.isSfxEnabled());
          this.refreshPauseFallbackSwitchVisual((_ref2 = (_this$findNodeByName4 = this.findNodeByName(pauseNode, 'VibrationSwitch')) != null ? _this$findNodeByName4 : this.findNodeByName(pauseNode, 'VabrationSwitch')) != null ? _ref2 : this.findNodeByName(pauseNode, 'vibrationSwitch'), this.isVibrationEnabled());
        };
        _proto.refreshPauseFallbackSwitchVisual = function refreshPauseFallbackSwitchVisual(switchNode, enabled) {
          var _this$findNodeByName5;
          if (!switchNode) {
            return;
          }
          var knob = this.findNodeByName(switchNode, 'Knob');
          if (knob) {
            knob.setPosition(enabled ? 22 : -22, knob.position.y, knob.position.z);
          }
          var trackSprite = (_this$findNodeByName5 = this.findNodeByName(switchNode, 'Track')) == null ? void 0 : _this$findNodeByName5.getComponent(Sprite);
          if (trackSprite) {
            trackSprite.color = enabled ? new Color(255, 204, 68, 255) : new Color(126, 110, 90, 255);
          }
        };
        _proto.findPausePanelComponent = function findPausePanelComponent(root) {
          if (!root) {
            return null;
          }
          var stack = [root];
          while (stack.length > 0) {
            var current = stack.pop();
            var components = current.getComponents(Component);
            for (var _iterator3 = _createForOfIteratorHelperLoose(components), _step3; !(_step3 = _iterator3()).done;) {
              var component = _step3.value;
              var candidate = component;
              if (typeof candidate.openPanel === 'function' && typeof candidate.closePanel === 'function') {
                return candidate;
              }
            }
            for (var _iterator4 = _createForOfIteratorHelperLoose(current.children), _step4; !(_step4 = _iterator4()).done;) {
              var child = _step4.value;
              stack.push(child);
            }
          }
          return null;
        };
        _proto.findPausePanelRoot = function findPausePanelRoot(root) {
          var _pausePanel$panelRoot;
          var pausePanel = this.findPausePanelComponent(root);
          if (pausePanel != null && (_pausePanel$panelRoot = pausePanel.panelRoot) != null && _pausePanel$panelRoot.isValid) {
            return pausePanel.panelRoot;
          }
          return this.findPauseRootByStructure(root);
        };
        _proto.findPauseRootByStructure = function findPauseRootByStructure(root) {
          if (!root) {
            return null;
          }
          var stack = [root];
          while (stack.length > 0) {
            var current = stack.pop();
            if (current.name === 'Pause' && current.children.some(function (child) {
              return child.name === 'Pausebg';
            })) {
              return current;
            }
            for (var _iterator5 = _createForOfIteratorHelperLoose(current.children), _step5; !(_step5 = _iterator5()).done;) {
              var child = _step5.value;
              stack.push(child);
            }
          }
          return null;
        };
        _proto.playToolVideo = function playToolVideo(onFinish) {
          var _this14 = this;
          if (this.toolActionRunning) {
            return;
          }
          this.toolActionRunning = true;
          this.closeToolPopup();

          // 预留激励视频时长，当前用短延时模拟视频观看成功
          this.scheduleOnce(function () {
            onFinish();
            _this14.toolActionRunning = false;
          }, 0.22);
        };
        _proto.openToolPopup = function openToolPopup(type) {
          this.setupToolPopups();
          if (this.popupInputLock || this.toolActionRunning) {
            return;
          }
          var popup = type === 'hint' ? this.hintPopup : type === 'shuffle' ? this.shufflePopup : this.brokePopup;
          if (!popup) {
            return;
          }
          this.closeAllToolPopups();
          popup.active = true;
          this.triggerVibration(18);
          this.activeToolPopup = popup;
          this.popupInputLock = true;
          this.setSceneButtonsLocked(true, popup, true);
        };
        _proto.closeToolPopup = function closeToolPopup() {
          this.closeAllToolPopups();
          this.activeToolPopup = null;
          this.popupInputLock = false;
          this.setSceneButtonsLocked(false, null);
        };
        _proto.closeAllToolPopups = function closeAllToolPopups() {
          this.hintPopup && (this.hintPopup.active = false);
          this.shufflePopup && (this.shufflePopup.active = false);
          this.brokePopup && (this.brokePopup.active = false);
        };
        _proto.closeAllResultPopups = function closeAllResultPopups() {
          this.winPopup && (this.winPopup.active = false);
          this.losePopup && (this.losePopup.active = false);
          this.diePopup && (this.diePopup.active = false);
          this.deadPopup && (this.deadPopup.active = false);
        };
        _proto.closeAllBlockingPopups = function closeAllBlockingPopups(unlockInput) {
          this.closeAllToolPopups();
          this.closeAllResultPopups();
          this.activeToolPopup = null;
          this.activeBlockingPopup = null;
          this.popupInputLock = false;
          this.setSceneButtonsLocked(false, null);
          if (unlockInput) {
            this.inputLocked = false;
          }
        };
        _proto.configureBoardLayoutForCurrentLevel = function configureBoardLayoutForCurrentLevel() {
          var layout = this.node.getComponent(Layout);
          var boardTransform = this.node.getComponent(UITransform);
          if (!layout || !boardTransform) {
            return;
          }
          this.tileWidth = FIXED_TILE_WIDTH;
          this.tileHeight = FIXED_TILE_HEIGHT;
          layout.cellSize = new Size(FIXED_TILE_WIDTH, FIXED_TILE_HEIGHT);
          layout.spacingY = FIXED_SPACING_Y;
          var cellWidth = layout.cellSize.width > 0 ? layout.cellSize.width : this.tileWidth;
          var cellHeight = layout.cellSize.height > 0 ? layout.cellSize.height : this.tileHeight;
          var stepX = cellWidth + layout.spacingX;
          var stepY = cellHeight + layout.spacingY;
          var contentWidth = this.columns * cellWidth + Math.max(0, this.columns - 1) * layout.spacingX;
          var contentHeight = this.rows * cellHeight + Math.max(0, this.rows - 1) * layout.spacingY;
          var freeWidth = Math.max(0, boardTransform.contentSize.width - contentWidth);
          var freeHeight = Math.max(0, boardTransform.contentSize.height - contentHeight);
          var horizontalPadding = Math.floor(freeWidth * 0.5);
          var verticalPadding = Math.floor(freeHeight * 0.5);
          layout.paddingLeft = horizontalPadding;
          layout.paddingRight = Math.max(0, freeWidth - horizontalPadding);
          layout.paddingTop = verticalPadding;
          layout.paddingBottom = Math.max(0, freeHeight - verticalPadding);

          // ensure board center alignment for 8x8 and dynamic level layouts
          if (stepX > 0 && stepY > 0) {
            layout.updateLayout();
          }
        };
        _proto.openBlockingPopup = function openBlockingPopup(popup, allowPauseButton) {
          if (allowPauseButton === void 0) {
            allowPauseButton = false;
          }
          if (!popup) {
            return;
          }
          this.closeAllToolPopups();
          this.closeAllResultPopups();
          this.stopPersistentHint(true);
          this.clearLinkLine();
          if (this.selectedTile) {
            this.deselectTile(this.selectedTile);
            this.selectedTile = null;
          }
          this.inputLocked = true;
          this.popupInputLock = true;
          this.activeBlockingPopup = popup;
          popup.active = true;
          this.setSceneButtonsLocked(true, popup, allowPauseButton);
        };
        _proto.setSceneButtonsLocked = function setSceneButtonsLocked(locked, allowedPopup, allowPauseButton) {
          if (allowPauseButton === void 0) {
            allowPauseButton = true;
          }
          var scene = this.node.scene;
          if (!scene) {
            return;
          }
          var allButtons = this.collectButtons(scene);
          if (!locked) {
            for (var _iterator6 = _createForOfIteratorHelperLoose(allButtons), _step6; !(_step6 = _iterator6()).done;) {
              var button = _step6.value;
              var previous = this.buttonInteractableCache.get(button);
              if (previous !== undefined) {
                button.interactable = previous;
              }
            }
            this.buttonInteractableCache.clear();
            return;
          }
          this.buttonInteractableCache.clear();
          for (var _iterator7 = _createForOfIteratorHelperLoose(allButtons), _step7; !(_step7 = _iterator7()).done;) {
            var _button = _step7.value;
            this.buttonInteractableCache.set(_button, _button.interactable);
            var allowed = allowPauseButton && this.isPauseButton(_button.node) || allowedPopup !== null && this.isDescendantOf(_button.node, allowedPopup);
            _button.interactable = allowed;
          }
        };
        _proto.collectButtons = function collectButtons(root) {
          var buttons = [];
          var stack = [root];
          while (stack.length > 0) {
            var node = stack.pop();
            var button = node.getComponent(Button);
            if (button) {
              buttons.push(button);
            }
            for (var _iterator8 = _createForOfIteratorHelperLoose(node.children), _step8; !(_step8 = _iterator8()).done;) {
              var child = _step8.value;
              stack.push(child);
            }
          }
          return buttons;
        };
        _proto.isDescendantOf = function isDescendantOf(node, ancestor) {
          var current = node;
          while (current) {
            if (current === ancestor) {
              return true;
            }
            current = current.parent;
          }
          return false;
        };
        _proto.isPauseButton = function isPauseButton(node) {
          var current = node;
          while (current) {
            if (current.name === 'PauseBtn' || current.name === 'Pause') {
              return true;
            }
            current = current.parent;
          }
          return false;
        };
        _proto.useHintToolAfterVideo = function useHintToolAfterVideo() {
          this.revealAvailableHint();
        };
        _proto.useShuffleToolAfterVideo = function useShuffleToolAfterVideo() {
          if (this.inputLocked) {
            return;
          }
          this.playShuffleToolAnimation();
        };
        _proto.useBrokeToolAfterVideo = function useBrokeToolAfterVideo() {
          if (this.inputLocked) {
            return;
          }
          var match = this.findAvailableMatch(this.isMineLevel());
          if (!match) {
            this.shuffleRemainingTiles();
            match = this.findAvailableMatch(this.isMineLevel());
          }
          if (!match) {
            return;
          }
          this.playSfx('碎石', this.sfxVolume * 1.35);
          this.triggerVibration(45);
          this.clearMatchedTiles(match.first, match.second, match.path);
        };
        _proto.showWinPopup = function showWinPopup() {
          this.commitLevelCoins();
          this.playSfx('win', this.sfxVolume);
          this.openBlockingPopup(this.winPopup, false);
          this.playPopupLevelAnimation(this.winPopup, 'happy', 'happy');
        };
        _proto.showLosePopup = function showLosePopup() {
          this.openBlockingPopup(this.losePopup, false);
          this.playPopupLevelAnimation(this.losePopup, 'sad', 'sad');
        };
        _proto.preloadLevelAnimationClips = function preloadLevelAnimationClips() {
          var _this15 = this;
          var names = ['stop', 'progress2'];
          for (var _i = 0, _names = names; _i < _names.length; _i++) {
            var name = _names[_i];
            this.preloadLevelAnimationClip(name);
          }
          this.scheduleOnce(function () {
            return _this15.preloadLevelAnimationClip('happy');
          }, 1.2);
          this.scheduleOnce(function () {
            return _this15.preloadLevelAnimationClip('sad');
          }, 2.4);
        };
        _proto.preloadLevelAnimationClip = function preloadLevelAnimationClip(clipName) {
          var _this16 = this;
          if (this.levelAnimationClipCache.has(clipName)) {
            return;
          }
          resources.load("animation/" + clipName, AnimationClip, function (clipError, clip) {
            if (clipError || !clip) {
              return;
            }
            _this16.levelAnimationClipCache.set(clipName, clip);
          });
        };
        _proto.playPopupLevelAnimation = function playPopupLevelAnimation(popup, nodeName, clipName) {
          var _this17 = this;
          var target = this.findNodeByName(popup, nodeName);
          if (!(target != null && target.isValid)) {
            return;
          }
          var cachedClip = this.levelAnimationClipCache.get(clipName);
          if (cachedClip) {
            this.playLoadedPopupLevelAnimation(target, cachedClip);
            return;
          }
          resources.load("animation/" + clipName, AnimationClip, function (clipError, clip) {
            if (clipError || !clip) {
              console.warn("[LinkGameBoard] Animation clip not found: " + clipName);
              return;
            }
            _this17.levelAnimationClipCache.set(clipName, clip);
            _this17.playLoadedPopupLevelAnimation(target, clip);
          });
        };
        _proto.playLoadedPopupLevelAnimation = function playLoadedPopupLevelAnimation(target, clip) {
          var _target$getComponent;
          if (!target.isValid || !target.activeInHierarchy) {
            return;
          }
          var animation = (_target$getComponent = target.getComponent(Animation)) != null ? _target$getComponent : target.addComponent(Animation);
          animation.stop();
          if (!animation.clips.includes(clip)) {
            animation.addClip(clip);
          }
          animation.defaultClip = clip;
          animation.play(clip.name);
        };
        _proto.showDiePopup = function showDiePopup() {
          this.openBlockingPopup(this.diePopup, false);
        };
        _proto.showDeadPopup = function showDeadPopup() {
          if (this.levelId <= 3 && this.recoverEarlyLevelDeadlock()) {
            this.inputLocked = false;
            this.popupInputLock = false;
            return;
          }
          if (!this.deadPopup) {
            if (this.forceCreateAvailableMatch()) {
              this.inputLocked = false;
            }
            return;
          }
          this.updateDeadProgressText();
          this.openBlockingPopup(this.deadPopup, false);
        };
        _proto.updateDeadProgressText = function updateDeadProgressText() {
          var _this$deadProgressLab, _this$findNodeByName$2, _this$findNodeByName6;
          this.deadProgressLabel = (_this$deadProgressLab = this.deadProgressLabel) != null && _this$deadProgressLab.isValid ? this.deadProgressLabel : (_this$findNodeByName$2 = (_this$findNodeByName6 = this.findNodeByName(this.deadPopup, 'progress')) == null ? void 0 : _this$findNodeByName6.getComponent(Label)) != null ? _this$findNodeByName$2 : null;
          if (!this.deadProgressLabel) {
            return;
          }
          this.deadProgressLabel.string = this.getCurrentProgressPercent() + "%";
        };
        _proto.getCurrentProgressPercent = function getCurrentProgressPercent() {
          var totalPairs = this.progressTotalPairs > 0 ? this.progressTotalPairs : this.resolveProgressTotalPairs();
          if (totalPairs <= 0) {
            return 0;
          }
          var ratio = Math.max(0, Math.min(1, this.clearedPairCount / totalPairs));
          return Math.round(ratio * 100);
        };
        _proto.handleDeadPopupVideo = function handleDeadPopupVideo() {
          var _this18 = this;
          if (this.toolActionRunning) {
            return;
          }
          this.toolActionRunning = true;
          this.scheduleOnce(function () {
            _this18.closeAllResultPopups();
            _this18.activeBlockingPopup = null;
            _this18.setSceneButtonsLocked(true, null, false);
            _this18.deadlockRescueMode = true;
            _this18.playShuffleToolAnimation(function (playable) {
              _this18.toolActionRunning = false;
              _this18.deadlockRescueMode = false;
              if (playable) {
                _this18.popupInputLock = false;
                _this18.setSceneButtonsLocked(false, null);
                _this18.inputLocked = false;
              } else {
                _this18.showDeadPopup();
              }
            });
          }, 0.22);
        };
        _proto.handleDiePopupVideo = function handleDiePopupVideo() {
          var _this19 = this;
          if (this.toolActionRunning) {
            return;
          }
          this.toolActionRunning = true;
          this.scheduleOnce(function () {
            _this19.closeAllResultPopups();
            _this19.currentLives = Math.min(_this19.maxLives, _this19.currentLives + 1);
            _this19.updateLivesDisplay();
            _this19.activeBlockingPopup = null;
            _this19.popupInputLock = false;
            _this19.setSceneButtonsLocked(false, null);
            _this19.inputLocked = false;
            _this19.toolActionRunning = false;
          }, 0.22);
        };
        _proto.loadMainScene = function loadMainScene() {
          director.loadScene('Main');
        };
        _proto.saveCurrentSceneLevel = function saveCurrentSceneLevel() {
          var _this$node$scene$name, _this$node$scene;
          var sceneName = (_this$node$scene$name = (_this$node$scene = this.node.scene) == null ? void 0 : _this$node$scene.name) != null ? _this$node$scene$name : '';
          var matched = sceneName.match(/^GameScene-(\d{3})$/);
          if (!matched) {
            return;
          }
          MainMenuController.setCurrentLevel(Number(matched[1]));
        };
        _proto.restartCurrentScene = function restartCurrentScene() {
          var _this$node$scene2;
          var sceneName = (_this$node$scene2 = this.node.scene) == null ? void 0 : _this$node$scene2.name;
          this.preloadAndLoadScene(sceneName || 'GameScene-001');
        };
        _proto.loadNextLevelScene = function loadNextLevelScene() {
          var _this$node$scene$name2, _this$node$scene3;
          this.commitLevelCoins();
          var sceneName = (_this$node$scene$name2 = (_this$node$scene3 = this.node.scene) == null ? void 0 : _this$node$scene3.name) != null ? _this$node$scene$name2 : '';
          var matched = sceneName.match(/^GameScene-(\d{3})$/);
          var nextLevel = matched ? Number(matched[1]) + 1 : 1;
          MainMenuController.setCurrentLevel(nextLevel);
          var nextSceneName = MainMenuController.getGameSceneName(nextLevel);
          this.preloadAndLoadScene(nextSceneName);
        };
        _proto.preloadAndLoadScene = function preloadAndLoadScene(sceneName) {
          var _this20 = this;
          var sceneLoadIssued = false;
          var loadSceneNow = function loadSceneNow() {
            var _this20$node;
            if (sceneLoadIssued || !((_this20$node = _this20.node) != null && _this20$node.isValid)) {
              return;
            }
            sceneLoadIssued = true;
            director.loadScene(sceneName);
          };
          this.scheduleOnce(loadSceneNow, 1.5);
          director.preloadScene(sceneName, function () {}, function (error) {
            if (error) {
              loadSceneNow();
              return;
            }
            loadSceneNow();
          });
        };
        _proto.playShuffleToolAnimation = function playShuffleToolAnimation(onComplete) {
          var _this21 = this;
          var activeTiles = this.tiles.filter(function (tile) {
            return !tile.removed;
          });
          if (activeTiles.length <= 2) {
            onComplete == null || onComplete(this.hasAnyAvailableMatch());
            return;
          }
          this.stopPersistentHint(true);
          this.inputLocked = true;
          this.selectedTile = null;
          this.clearLinkLine();
          this.playSfx('使用洗牌道具', this.sfxVolume * 1.3);
          this.triggerVibration([28, 35, 28]);
          var center = new Vec3(0, 0, 0);
          var finalPositions = activeTiles.map(function (tile) {
            return tile.node.position.clone();
          });
          var gathered = 0;
          for (var _iterator9 = _createForOfIteratorHelperLoose(activeTiles), _step9; !(_step9 = _iterator9()).done;) {
            var tile = _step9.value;
            Tween.stopAllByTarget(tile.node);
            tween(tile.node).to(0.22, {
              position: center,
              scale: new Vec3(0.9, 0.9, 1)
            }).call(function () {
              gathered++;
              if (gathered === activeTiles.length) {
                _this21.shuffleRemainingTilesInternal(_this21.deadlockRescueMode);
                _this21.scatterShuffledTiles(activeTiles, finalPositions, onComplete);
              }
            }).start();
          }
        };
        _proto.scatterShuffledTiles = function scatterShuffledTiles(tiles, finalPositions, onComplete) {
          var _this22 = this;
          var done = 0;
          for (var index = 0; index < tiles.length; index++) {
            var tile = tiles[index];
            tween(tile.node).delay(index * 0.015).to(0.18, {
              position: finalPositions[index],
              scale: Vec3.ONE
            }).call(function () {
              done++;
              if (done === tiles.length) {
                _this22.playAllIconsBounce(function () {
                  _this22.inputLocked = false;
                  var playable = _this22.hasAnyAvailableMatch();
                  if (!playable) {
                    _this22.showDeadPopup();
                  }
                  onComplete == null || onComplete(playable);
                });
              }
            }).start();
          }
        };
        _proto.revealAvailableHint = function revealAvailableHint() {
          if (this.inputLocked || this.popupInputLock || this.tiles.length === 0) {
            return;
          }
          var match = this.findAvailableMatch(this.isMineLevel());
          if (!match) {
            this.shuffleRemainingTiles();
            match = this.findAvailableMatch(this.isMineLevel());
          }
          if (!match) {
            return;
          }
          this.stopPersistentHint(true);
          this.selectedTile = null;
          this.playSfx('使用提示道具', this.sfxVolume * 1.3, ['click']);
          this.triggerVibration(35);
          this.startPersistentHint(match);
        };
        _proto.findAvailableMatch = function findAvailableMatch(excludeHiddenMines) {
          var _this23 = this;
          if (excludeHiddenMines === void 0) {
            excludeHiddenMines = false;
          }
          if (this.levelId === 1 && this.clearedPairCount === 0) {
            var forcedMatch = this.findLevel1TutorialMatch();
            if (forcedMatch) {
              return forcedMatch;
            }
          }
          var activeTiles = this.tiles.filter(function (tile) {
            if (!_this23.isTilePlayableForMatch(tile)) {
              return false;
            }
            if (!excludeHiddenMines) {
              return true;
            }
            return !_this23.mineTileNodes.has(tile.node);
          });
          for (var first = 0; first < activeTiles.length; first++) {
            for (var second = first + 1; second < activeTiles.length; second++) {
              if (activeTiles[first].typeId !== activeTiles[second].typeId) {
                continue;
              }
              var path = this.findPath(activeTiles[first], activeTiles[second]);
              if (path) {
                return {
                  first: activeTiles[first],
                  second: activeTiles[second],
                  path: path
                };
              }
            }
          }
          return null;
        };
        _proto.isTileInSpotlight = function isTileInSpotlight(tile) {
          if (this.isConcealedDarkArcTile(tile)) {
            return false;
          }
          if (this.levelId === 2) {
            if (!this.level2LitCells.has(this.makeGridKey(tile.row, tile.col))) {
              return false;
            }
            return this.isLevel2TileFullyLit(tile);
          }
          if (!this.enableSpotlight) {
            return true;
          }
          return this.isTileFullyInsideSpotlightCircle(tile, this.getLevel2FogFocusPosition(), this.getLevel2FogRadius());
        };
        _proto.getCurrentSpotlightRadius = function getCurrentSpotlightRadius() {
          if (!this.enableSpotlight) {
            return Number.POSITIVE_INFINITY;
          }
          return this.spotlightBaseRadius + this.clearedPairCount * this.spotlightGrowthPerPair;
        };
        _proto.isConcealedDarkArcTile = function isConcealedDarkArcTile(tile) {
          return this.darkArcTileNodes.has(tile.node);
        };
        _proto.isFrozenTile = function isFrozenTile(tile) {
          return this.frozenTileNodes.has(tile.node);
        };
        _proto.isObstacleTile = function isObstacleTile(tile) {
          return tile.kind === 'obstacle' || this.obstacleTileNodes.has(tile.node);
        };
        _proto.isTilePlayableForMatch = function isTilePlayableForMatch(tile) {
          return !tile.removed && !this.isObstacleTile(tile) && !this.explodedMineTileNodes.has(tile.node) && this.isTileInSpotlight(tile) && !this.isFrozenTile(tile);
        };
        _proto.hasClearedAllMatchTiles = function hasClearedAllMatchTiles() {
          var _this24 = this;
          return this.tiles.every(function (tile) {
            return tile.removed || _this24.isObstacleTile(tile);
          });
        };
        _proto.isTileFullyInsideSpotlightCircle = function isTileFullyInsideSpotlightCircle(tile, center, radius) {
          var _transform$contentSiz, _transform$contentSiz2;
          if (radius <= 0) {
            return false;
          }
          var transform = tile.node.getComponent(UITransform);
          var width = (_transform$contentSiz = transform == null ? void 0 : transform.contentSize.width) != null ? _transform$contentSiz : this.tileWidth;
          var height = (_transform$contentSiz2 = transform == null ? void 0 : transform.contentSize.height) != null ? _transform$contentSiz2 : this.tileHeight;
          var halfWidth = width * Math.abs(tile.node.scale.x) * 0.5;
          var halfHeight = height * Math.abs(tile.node.scale.y) * 0.5;
          var centerX = tile.node.position.x;
          var centerY = tile.node.position.y;
          var r2 = radius * radius;
          var epsilon = 0.01;
          var corners = [new Vec3(centerX - halfWidth, centerY - halfHeight, 0), new Vec3(centerX - halfWidth, centerY + halfHeight, 0), new Vec3(centerX + halfWidth, centerY - halfHeight, 0), new Vec3(centerX + halfWidth, centerY + halfHeight, 0)];
          for (var _i2 = 0, _corners = corners; _i2 < _corners.length; _i2++) {
            var corner = _corners[_i2];
            var dx = corner.x - center.x;
            var dy = corner.y - center.y;
            if (dx * dx + dy * dy > r2 + epsilon) {
              return false;
            }
          }
          return true;
        };
        _proto.isLevel2TileFullyLit = function isLevel2TileFullyLit(tile) {
          if (this.clearedPairCount === 0 && this.isLevel2OpeningCenterTile(tile)) {
            return true;
          }
          return this.isTileFullyInsideSpotlightCircle(tile, this.getLevel2FogFocusPosition(), this.getLevel2FogRadius());
        };
        _proto.updateSpotlightState = function updateSpotlightState() {
          if (this.levelId === 1) {
            this.updateLevel1Presentation();
            return;
          }
          if (this.isFogMaskedLevel()) {
            if (this.levelId === 2) {
              this.updateLevel2LitCells();
            } else {
              this.level2LitCells.clear();
            }
            this.updateLevel2Presentation();
            for (var _iterator10 = _createForOfIteratorHelperLoose(this.tiles), _step10; !(_step10 = _iterator10()).done;) {
              var tile = _step10.value;
              if (tile.removed) {
                continue;
              }
              this.updateSpotlightTileVisual(tile, this.isTileInSpotlight(tile));
            }
            return;
          }
          if (!this.enableSpotlight) {
            if (this.isDarkArcLevel()) {
              for (var _iterator11 = _createForOfIteratorHelperLoose(this.tiles), _step11; !(_step11 = _iterator11()).done;) {
                var _tile = _step11.value;
                if (!_tile.removed) {
                  this.updateDarkArcTileVisual(_tile);
                }
              }
            }
            return;
          }
          for (var _iterator12 = _createForOfIteratorHelperLoose(this.tiles), _step12; !(_step12 = _iterator12()).done;) {
            var _tile2 = _step12.value;
            if (_tile2.removed) {
              continue;
            }
            this.updateSpotlightTileVisual(_tile2, this.isTileInSpotlight(_tile2));
          }
        };
        _proto.isTileClickableForCurrentLevel = function isTileClickableForCurrentLevel(tile) {
          if (this.levelId === 2) {
            return this.isTileInSpotlight(tile);
          }
          if (this.levelId !== 1) {
            return true;
          }
          if (!this.isLevel1TileRevealed(tile)) {
            return false;
          }
          if (this.clearedPairCount > 0) {
            return true;
          }
          var _this$getLevel1Tutori = this.getLevel1TutorialFirstPairCells(),
            top = _this$getLevel1Tutori.top,
            bottom = _this$getLevel1Tutori.bottom;
          if (!this.selectedTile) {
            return tile.row === bottom.row && tile.col === bottom.col;
          }
          if (this.selectedTile.row === bottom.row && this.selectedTile.col === bottom.col) {
            return tile.row === top.row && tile.col === top.col;
          }
          if (this.selectedTile.row === top.row && this.selectedTile.col === top.col) {
            return tile.row === bottom.row && tile.col === bottom.col;
          }
          return false;
        };
        _proto.updateLevel2Presentation = function updateLevel2Presentation() {
          if (!this.isFogMaskedLevel()) {
            this.resetLevel2PresentationState();
            return;
          }
          this.ensureLevel2FogBands();
          this.syncLevel2OverlayLayout();
          this.drawLevel2Fog();
        };
        _proto.resetLevel2PresentationState = function resetLevel2PresentationState() {
          for (var _iterator13 = _createForOfIteratorHelperLoose(this.level2FogBands), _step13; !(_step13 = _iterator13()).done;) {
            var band = _step13.value;
            band.root.destroy();
          }
          this.level2FogBands = [];
        };
        _proto.updateLevel2TileVisual = function updateLevel2TileVisual(tile) {
          this.updateSpotlightTileVisual(tile, this.isTileInSpotlight(tile));
        };
        _proto.updateDarkArcTileVisual = function updateDarkArcTileVisual(tile) {
          if (this.isObstacleTile(tile)) {
            this.updateObstacleTileVisual(tile);
            return;
          }
          if (!this.isConcealedDarkArcTile(tile) && this.isFrozenTile(tile)) {
            this.updateFrozenTileVisual(tile);
            return;
          }
          this.updateSpotlightTileVisual(tile, !this.isConcealedDarkArcTile(tile));
        };
        _proto.updateFrozenTileVisual = function updateFrozenTileVisual(tile) {
          if (!this.isFrozenTile(tile)) {
            this.clearIceOverlay(tile);
            if (tile.bgSprite && tile.bgBaseSpriteFrame) {
              tile.bgSprite.spriteFrame = tile.bgBaseSpriteFrame;
              tile.bgSprite.color = this.normalColor;
            }
            tile.sprite.enabled = true;
            tile.sprite.color = this.normalColor;
            tile.sprite.node.setPosition(tile.iconBasePosition);
            tile.sprite.node.setScale(tile.iconBaseScale);
            return;
          }
          this.setTileOpacity(tile, 255);
          if (tile.bgSprite && tile.bgBaseSpriteFrame) {
            tile.bgSprite.enabled = true;
            tile.bgSprite.spriteFrame = tile.bgBaseSpriteFrame;
            tile.bgSprite.color = this.normalColor;
          }
          tile.sprite.enabled = true;
          tile.sprite.color = this.normalColor;
          tile.sprite.node.setPosition(tile.iconBasePosition);
          tile.sprite.node.setScale(tile.iconBaseScale);
          this.ensureIceOverlay(tile);
        };
        _proto.ensureIceOverlay = function ensureIceOverlay(tile) {
          var _tile$iceOverlayNode;
          if ((_tile$iceOverlayNode = tile.iceOverlayNode) != null && _tile$iceOverlayNode.isValid) {
            tile.iceOverlayNode.active = true;
            tile.iceOverlayNode.setPosition(Vec3.ZERO);
            tile.iceOverlayNode.setScale(Vec3.ONE);
            this.positionIceOverlayContent(tile.iceOverlayNode, tile);
            tile.iceOverlayNode.setSiblingIndex(tile.node.children.length - 1);
            return tile.iceOverlayNode;
          }
          if (!this.iceBlockPrefab) {
            return null;
          }
          var overlay = instantiate(this.iceBlockPrefab);
          overlay.name = 'IceOverlay';
          tile.node.addChild(overlay);
          overlay.setPosition(Vec3.ZERO);
          overlay.setScale(Vec3.ONE);
          this.prepareIceOverlayInstance(overlay, tile);
          overlay.setSiblingIndex(tile.node.children.length - 1);
          tile.iceOverlayNode = overlay;
          return overlay;
        };
        _proto.prepareIceOverlayInstance = function prepareIceOverlayInstance(root, tile) {
          var _root$getChildByName, _root$getChildByName2, _ref3, _root$getChildByName3, _tileTransform$conten, _tileTransform$conten2, _root$getComponent;
          var bgNode = (_root$getChildByName = root.getChildByName('Bg')) != null ? _root$getChildByName : root.getChildByName('bg');
          var iconNode = (_root$getChildByName2 = root.getChildByName('icon')) != null ? _root$getChildByName2 : root.getChildByName('Icon');
          var iceNode = (_ref3 = (_root$getChildByName3 = root.getChildByName('ice')) != null ? _root$getChildByName3 : root.getChildByName('Ice')) != null ? _ref3 : root;
          if (bgNode) {
            bgNode.active = false;
          }
          if (iconNode) {
            iconNode.active = false;
          }
          iceNode.active = true;
          var tileTransform = tile.node.getComponent(UITransform);
          var width = (_tileTransform$conten = tileTransform == null ? void 0 : tileTransform.contentSize.width) != null ? _tileTransform$conten : this.tileWidth;
          var height = (_tileTransform$conten2 = tileTransform == null ? void 0 : tileTransform.contentSize.height) != null ? _tileTransform$conten2 : this.tileHeight;
          var rootTransform = (_root$getComponent = root.getComponent(UITransform)) != null ? _root$getComponent : root.addComponent(UITransform);
          rootTransform.setContentSize(width, height);
          var iceTransform = iceNode.getComponent(UITransform);
          if (iceTransform) {
            iceTransform.setContentSize(width, height);
          }
          this.positionIceOverlayContent(root, tile);
          iceNode.setScale(Vec3.ONE);
          return iceNode;
        };
        _proto.positionIceOverlayContent = function positionIceOverlayContent(root, tile) {
          var _ref4, _root$getChildByName4, _tile$bgSprite$node$p, _tile$bgSprite;
          var iceNode = (_ref4 = (_root$getChildByName4 = root.getChildByName('ice')) != null ? _root$getChildByName4 : root.getChildByName('Ice')) != null ? _ref4 : root;
          var basePosition = (_tile$bgSprite$node$p = (_tile$bgSprite = tile.bgSprite) == null ? void 0 : _tile$bgSprite.node.position) != null ? _tile$bgSprite$node$p : Vec3.ZERO;
          // Keep frozen overlay perfectly aligned with the normal tile area.
          iceNode.setPosition(basePosition.x, basePosition.y, basePosition.z);
        };
        _proto.clearIceOverlay = function clearIceOverlay(tile) {
          var _tile$iceOverlayNode2;
          if ((_tile$iceOverlayNode2 = tile.iceOverlayNode) != null && _tile$iceOverlayNode2.isValid) {
            tile.iceOverlayNode.destroy();
          }
          tile.iceOverlayNode = null;
        };
        _proto.updateObstacleTileVisual = function updateObstacleTileVisual(tile) {
          this.clearIceOverlay(tile);
          this.setTileOpacity(tile, 255);
          tile.sprite.enabled = false;
          if (tile.bgSprite) {
            tile.bgSprite.enabled = false;
          }
          this.ensureObstacleOverlay(tile);
        };
        _proto.ensureObstacleOverlay = function ensureObstacleOverlay(tile) {
          var _tile$obstacleOverlay;
          if ((_tile$obstacleOverlay = tile.obstacleOverlayNode) != null && _tile$obstacleOverlay.isValid) {
            tile.obstacleOverlayNode.active = true;
            tile.obstacleOverlayNode.setPosition(Vec3.ZERO);
            tile.obstacleOverlayNode.setScale(Vec3.ONE);
            this.syncObstacleOverlayToTile(tile, tile.obstacleOverlayNode);
            tile.obstacleOverlayNode.setSiblingIndex(tile.node.children.length - 1);
            this.disableNodeInputRecursively(tile.obstacleOverlayNode);
            return tile.obstacleOverlayNode;
          }
          if (!this.obstaclePrefab) {
            return null;
          }
          var overlay = instantiate(this.obstaclePrefab);
          overlay.name = 'ObstacleOverlay';
          tile.node.addChild(overlay);
          overlay.setPosition(Vec3.ZERO);
          overlay.setScale(Vec3.ONE);
          this.syncObstacleOverlayToTile(tile, overlay);
          this.disableNodeInputRecursively(overlay);
          overlay.setSiblingIndex(tile.node.children.length - 1);
          tile.obstacleOverlayNode = overlay;
          return overlay;
        };
        _proto.syncObstacleOverlayToTile = function syncObstacleOverlayToTile(tile, overlay) {
          var _tile$bgSprite$node, _tile$bgSprite2, _bgTransform$contentS, _bgTransform$contentS2, _overlay$getComponent, _overlay$getChildByNa;
          var bgNode = (_tile$bgSprite$node = (_tile$bgSprite2 = tile.bgSprite) == null ? void 0 : _tile$bgSprite2.node) != null ? _tile$bgSprite$node : tile.node;
          var bgTransform = bgNode.getComponent(UITransform);
          var width = (_bgTransform$contentS = bgTransform == null ? void 0 : bgTransform.contentSize.width) != null ? _bgTransform$contentS : this.tileWidth;
          var height = (_bgTransform$contentS2 = bgTransform == null ? void 0 : bgTransform.contentSize.height) != null ? _bgTransform$contentS2 : this.tileHeight;
          var overlayTransform = (_overlay$getComponent = overlay.getComponent(UITransform)) != null ? _overlay$getComponent : overlay.addComponent(UITransform);
          overlayTransform.setContentSize(width, height);
          var visualNode = (_overlay$getChildByNa = overlay.getChildByName('zhangai')) != null ? _overlay$getChildByNa : overlay;
          this.fitObstacleVisualToTile(overlay, width, height);
          visualNode.setPosition(bgNode.position.clone());
          visualNode.setScale(Vec3.ONE);
        };
        _proto.fitObstacleVisualToTile = function fitObstacleVisualToTile(root, width, height) {
          var transform = root.getComponent(UITransform);
          if (transform) {
            transform.setContentSize(width, height);
          }
          var sprite = root.getComponent(Sprite);
          if (sprite) {
            sprite.sizeMode = Sprite.SizeMode.CUSTOM;
          }
          for (var _iterator14 = _createForOfIteratorHelperLoose(root.children), _step14; !(_step14 = _iterator14()).done;) {
            var child = _step14.value;
            this.fitObstacleVisualToTile(child, width, height);
          }
        };
        _proto.disableNodeInputRecursively = function disableNodeInputRecursively(root) {
          root.targetOff(this);
          var button = root.getComponent(Button);
          if (button) {
            button.enabled = false;
            button.interactable = false;
          }
          for (var _iterator15 = _createForOfIteratorHelperLoose(root.children), _step15; !(_step15 = _iterator15()).done;) {
            var child = _step15.value;
            this.disableNodeInputRecursively(child);
          }
        };
        _proto.clearObstacleOverlay = function clearObstacleOverlay(tile) {
          var _tile$obstacleOverlay2;
          if ((_tile$obstacleOverlay2 = tile.obstacleOverlayNode) != null && _tile$obstacleOverlay2.isValid) {
            tile.obstacleOverlayNode.destroy();
          }
          tile.obstacleOverlayNode = null;
        };
        _proto.playMineIntro = function playMineIntro(onComplete) {
          var _this25 = this,
            _this$mineIntroCountO;
          if (!this.minePrefab) {
            onComplete();
            return;
          }
          var candidates = this.tiles.filter(function (tile) {
            return !tile.removed && !_this25.darkArcTileNodes.has(tile.node) && !_this25.isObstacleTile(tile) && !_this25.isFrozenTile(tile);
          });
          this.shuffle(candidates);
          var requestedCount = (_this$mineIntroCountO = this.mineIntroCountOverride) != null ? _this$mineIntroCountO : this.levelId === 19 || this.levelId === 29 ? 2 : 4;
          this.mineIntroCountOverride = null;
          var mineCount = Math.min(candidates.length, Math.max(0, requestedCount));
          if (mineCount <= 0) {
            onComplete();
            return;
          }
          var warningNodes = [];
          var raisedTiles = [];
          for (var index = 0; index < mineCount; index++) {
            var tile = candidates[index];
            tile.originalSiblingIndex = tile.node.getSiblingIndex();
            tile.node.setSiblingIndex(tile.node.parent.children.length - 1);
            raisedTiles.push(tile);
            this.mineTileNodes.add(tile.node);
            var warning = this.createMineWarningNode(tile);
            if (warning) {
              warningNodes.push(warning);
              this.playMineWarningShake(warning);
            }
          }
          this.scheduleOnce(function () {
            for (var _i3 = 0, _warningNodes = warningNodes; _i3 < _warningNodes.length; _i3++) {
              var _warning = _warningNodes[_i3];
              Tween.stopAllByTarget(_warning);
              if (_warning.isValid) {
                _warning.destroy();
              }
            }
            for (var _i4 = 0, _raisedTiles = raisedTiles; _i4 < _raisedTiles.length; _i4++) {
              var _tile3$node;
              var _tile3 = _raisedTiles[_i4];
              if ((_tile3$node = _tile3.node) != null && _tile3$node.isValid && _tile3.originalSiblingIndex !== undefined) {
                _tile3.node.setSiblingIndex(_tile3.originalSiblingIndex);
                _tile3.originalSiblingIndex = undefined;
              }
            }
            onComplete();
          }, 3);
        };
        _proto.createMineWarningNode = function createMineWarningNode(tile) {
          var _tile$bgSprite$node2, _tile$bgSprite3, _bgTransform$contentS3, _bgTransform$contentS4, _ref5, _mine$getChildByName, _mineBgTransform$cont, _mineBgTransform$cont2;
          if (!this.minePrefab) {
            return null;
          }
          var root = new Node("MineWarning_" + Date.now() + "_" + tile.row + "_" + tile.col);
          tile.node.addChild(root);
          root.setPosition(Vec3.ZERO);
          root.setScale(Vec3.ONE);
          var bgNode = (_tile$bgSprite$node2 = (_tile$bgSprite3 = tile.bgSprite) == null ? void 0 : _tile$bgSprite3.node) != null ? _tile$bgSprite$node2 : tile.node;
          var bgTransform = bgNode.getComponent(UITransform);
          var width = (_bgTransform$contentS3 = bgTransform == null ? void 0 : bgTransform.contentSize.width) != null ? _bgTransform$contentS3 : this.tileWidth;
          var height = (_bgTransform$contentS4 = bgTransform == null ? void 0 : bgTransform.contentSize.height) != null ? _bgTransform$contentS4 : this.tileHeight;
          var mineScale = 1.05;
          var mineWidth = width * mineScale;
          var mineHeight = height * mineScale;
          var rootTransform = root.addComponent(UITransform);
          rootTransform.setContentSize(mineWidth, mineHeight);
          root.setSiblingIndex(tile.node.children.length - 1);
          var glow = new Node('MineGlow');
          root.addChild(glow);
          glow.setPosition(bgNode.position.clone());
          var glowTransform = glow.addComponent(UITransform);
          glowTransform.setContentSize(mineWidth, mineHeight);
          var graphics = glow.addComponent(Graphics);
          graphics.fillColor = new Color(255, 26, 18, 48);
          graphics.strokeColor = new Color(255, 42, 32, 235);
          graphics.lineWidth = 7;
          var borderW = mineWidth;
          var borderH = mineHeight;
          var borderX = -borderW * 0.5;
          var borderY = -borderH * 0.5;
          graphics.roundRect(borderX, borderY, borderW, borderH, 10);
          graphics.fill();
          graphics.strokeColor = new Color(255, 20, 20, 255);
          graphics.lineWidth = 9;
          graphics.roundRect(borderX, borderY, borderW, borderH, 10);
          graphics.stroke();
          graphics.strokeColor = new Color(255, 235, 80, 220);
          graphics.lineWidth = 3;
          graphics.roundRect(borderX + 6, borderY + 6, borderW - 12, borderH - 12, 8);
          graphics.stroke();
          var mine = instantiate(this.minePrefab);
          mine.name = 'MineOverlay';
          root.addChild(mine);
          var mineBg = (_ref5 = (_mine$getChildByName = mine.getChildByName('bg')) != null ? _mine$getChildByName : mine.getChildByName('Bg')) != null ? _ref5 : mine;
          var mineBgTransform = mineBg.getComponent(UITransform);
          var sourceWidth = (_mineBgTransform$cont = mineBgTransform == null ? void 0 : mineBgTransform.contentSize.width) != null ? _mineBgTransform$cont : width;
          var sourceHeight = (_mineBgTransform$cont2 = mineBgTransform == null ? void 0 : mineBgTransform.contentSize.height) != null ? _mineBgTransform$cont2 : height;
          var visualScale = Math.min(mineWidth / sourceWidth, mineHeight / sourceHeight);
          mine.setPosition(Vec3.ZERO);
          mine.setScale(new Vec3(visualScale, visualScale, 1));
          mineBg.setPosition(bgNode.position.clone());
          this.disableNodeInputRecursively(root);
          root.setSiblingIndex(tile.node.children.length - 1);
          root.setScale(new Vec3(0.4, 0.4, 1));
          tween(root).to(0.18, {
            scale: new Vec3(1.15, 1.15, 1)
          }, {
            easing: 'backOut'
          }).to(0.08, {
            scale: Vec3.ONE
          }, {
            easing: 'sineInOut'
          }).start();
          return root;
        };
        _proto.playMineWarningShake = function playMineWarningShake(root) {
          root.angle = 0;
          tween(root).repeat(18, tween(root).to(0.06, {
            angle: -8
          }, {
            easing: 'sineInOut'
          }).to(0.06, {
            angle: 8
          }, {
            easing: 'sineInOut'
          }).to(0.04, {
            angle: 0
          }, {
            easing: 'sineInOut'
          })).to(0.08, {
            angle: 0
          }).start();
        };
        _proto.triggerMineExplosion = function triggerMineExplosion(tile) {
          var _this26 = this;
          this.inputLocked = true;
          this.selectedTile = null;
          this.clearLinkLine();
          this.mineTileNodes["delete"](tile.node);
          this.explodedMineTileNodes.add(tile.node);
          this.playSfx('boom', this.sfxVolume * 2.1, ['爆炸', 'explosion', 'wrong']);
          this.triggerVibration([90, 80, 90]);
          this.showMineTilePermanently(tile, true);
          Tween.stopAllByTarget(tile.node);
          tile.node.angle = 0;
          tween(tile.node).to(0.08, {
            scale: new Vec3(1.25, 1.25, 1),
            angle: -8
          }).to(0.08, {
            scale: new Vec3(0.95, 0.95, 1),
            angle: 8
          }).to(0.08, {
            scale: Vec3.ONE,
            angle: 0
          }).call(function () {
            _this26.loseLife();
            _this26.inputLocked = _this26.currentLives <= 0;
          }).start();
        };
        _proto.showMineTilePermanently = function showMineTilePermanently(tile, playBoomAnimation) {
          var _mineRoot$getComponen;
          if (playBoomAnimation === void 0) {
            playBoomAnimation = true;
          }
          if (!this.minePrefab) {
            return;
          }
          tile.sprite.enabled = false;
          if (tile.bgSprite) {
            tile.bgSprite.enabled = false;
          }
          var old = tile.node.getChildByName('PermanentMineOverlay');
          if (old) {
            old.destroy();
          }
          var mineRoot = this.createMineWarningNode(tile);
          if (!mineRoot) {
            return;
          }
          mineRoot.name = 'PermanentMineOverlay';
          Tween.stopAllByTarget(mineRoot);
          mineRoot.angle = 0;
          mineRoot.setScale(Vec3.ONE);
          mineRoot.setSiblingIndex(tile.node.children.length - 1);
          var animation = (_mineRoot$getComponen = mineRoot.getComponent(Animation)) != null ? _mineRoot$getComponen : mineRoot.getComponentInChildren(Animation);
          if (animation && playBoomAnimation) {
            var _ref6, _this$resolveAnimatio;
            var boomClipName = (_ref6 = (_this$resolveAnimatio = this.resolveAnimationClipName(animation, 'boom.anim')) != null ? _this$resolveAnimatio : this.resolveAnimationClipName(animation, 'boom')) != null ? _ref6 : '';
            if (boomClipName) {
              var _state$duration, _state$speed;
              var state = animation.getState(boomClipName);
              var duration = Math.max(0.05, ((_state$duration = state == null ? void 0 : state.duration) != null ? _state$duration : 0.5) / Math.max(0.01, (_state$speed = state == null ? void 0 : state.speed) != null ? _state$speed : 1));
              animation.play(boomClipName);
              this.scheduleOnce(function () {
                if (!mineRoot.isValid || !animation.isValid) {
                  return;
                }
                var resetState = animation.getState(boomClipName);
                if (resetState) {
                  resetState.time = 0;
                  resetState.sample();
                }
                animation.stop();
              }, duration);
            }
          }
        };
        _proto.resetMineStatesAndVisuals = function resetMineStatesAndVisuals(keepExploded) {
          if (keepExploded === void 0) {
            keepExploded = false;
          }
          this.mineTileNodes.clear();
          if (!keepExploded) {
            this.explodedMineTileNodes.clear();
          }
          for (var _iterator16 = _createForOfIteratorHelperLoose(this.tiles), _step16; !(_step16 = _iterator16()).done;) {
            var tile = _step16.value;
            if (tile.removed) {
              continue;
            }
            var isExploded = keepExploded && this.explodedMineTileNodes.has(tile.node);
            if (isExploded) {
              this.showMineTilePermanently(tile, false);
              continue;
            }
            var old = tile.node.getChildByName('PermanentMineOverlay');
            if (old != null && old.isValid) {
              old.destroy();
            }
            tile.sprite.enabled = true;
            tile.sprite.color = this.normalColor;
            if (tile.bgSprite && tile.bgBaseSpriteFrame) {
              tile.bgSprite.enabled = true;
              tile.bgSprite.spriteFrame = tile.bgBaseSpriteFrame;
              tile.bgSprite.color = this.normalColor;
            }
            tile.node.setScale(Vec3.ONE);
            tile.node.angle = 0;
          }
        };
        _proto.updateSpotlightTileVisual = function updateSpotlightTileVisual(tile, isLit) {
          this.setTileOpacity(tile, 255);
          tile.sprite.color = this.normalColor;
          var wasBack = !!tile.bgSprite && !!this.level2BackSpriteFrame && tile.bgSprite.spriteFrame === this.level2BackSpriteFrame;
          if (tile.bgSprite) {
            tile.bgSprite.spriteFrame = !isLit && this.level2BackSpriteFrame ? this.level2BackSpriteFrame : tile.bgBaseSpriteFrame;
            tile.bgSprite.color = this.normalColor;
          }
          tile.sprite.enabled = isLit;
          if (isLit) {
            tile.sprite.node.setPosition(tile.iconBasePosition);
            tile.sprite.node.setScale(tile.iconBaseScale);
            if (wasBack) {
              this.playBackRevealFlip(tile);
            }
          }
        };
        _proto.playBackRevealFlip = function playBackRevealFlip(tile) {
          Tween.stopAllByTarget(tile.node);
          tile.node.angle = 0;
          tile.node.setScale(new Vec3(0.08, 1, 1));
          tween(tile.node).to(0.11, {
            scale: new Vec3(1.08, 1, 1)
          }, {
            easing: 'quadOut'
          }).to(0.08, {
            scale: Vec3.ONE
          }, {
            easing: 'quadInOut'
          }).start();
        };
        _proto.isLevel1TileRevealed = function isLevel1TileRevealed(tile) {
          var _this$grid$tile$row;
          return ((_this$grid$tile$row = this.grid[tile.row]) == null ? void 0 : _this$grid$tile$row[tile.col]) === tile && !tile.removed;
        };
        _proto.getLevel1TutorialFirstPairCells = function getLevel1TutorialFirstPairCells() {
          var rs = this.level1Area.rowStart;
          var cs = this.level1Area.colStart;
          return {
            top: {
              row: rs + 1,
              col: cs + 1
            },
            bottom: {
              row: rs + 2,
              col: cs + 1
            }
          };
        };
        _proto.findLevel1TutorialMatch = function findLevel1TutorialMatch() {
          var _this$getLevel1Tutori2 = this.getLevel1TutorialFirstPairCells(),
            top = _this$getLevel1Tutori2.top,
            bottom = _this$getLevel1Tutori2.bottom;
          var first = this.findTileByGrid(bottom.row, bottom.col);
          var second = this.findTileByGrid(top.row, top.col);
          if (!first || !second || first.removed || second.removed || first.typeId !== second.typeId) {
            return null;
          }
          var path = this.findPath(first, second);
          if (!path) {
            return null;
          }
          return {
            first: first,
            second: second,
            path: path
          };
        };
        _proto.updateLevel1Presentation = function updateLevel1Presentation() {
          if (this.levelId !== 1) {
            this.clearLevel1Presentation();
            return;
          }
          this.updateLevel1Fog();
          this.updateLevel1Guide();
        };
        _proto.clearLevel1Presentation = function clearLevel1Presentation() {
          var _this$level1GuideLaye;
          if (this.level1GuideRingNode) {
            Tween.stopAllByTarget(this.level1GuideRingNode);
          }
          for (var _iterator17 = _createForOfIteratorHelperLoose(this.level1FogBands), _step17; !(_step17 = _iterator17()).done;) {
            var band = _step17.value;
            band.root.destroy();
          }
          this.level1FogBands = [];
          (_this$level1GuideLaye = this.level1GuideLayer) == null || _this$level1GuideLaye.destroy();
          this.level1GuideLayer = null;
          this.level1GuideRingNode = null;
          this.level1GuideRingGraphics = null;
          this.level1GuideLabelNode = null;
          this.level1GuideLabel = null;
        };
        _proto.ensureLevel1FogBands = function ensureLevel1FogBands() {
          var _this$node$parent;
          var reusable = this.level1FogBands.length === 3 && this.level1FogBands.every(function (band) {
            return band.root.isValid;
          });
          if (reusable) {
            this.syncLevel1OverlayLayout();
            return;
          }
          for (var _iterator18 = _createForOfIteratorHelperLoose(this.level1FogBands), _step18; !(_step18 = _iterator18()).done;) {
            var band = _step18.value;
            band.root.destroy();
          }
          this.level1FogBands = [];
          var defs = [{
            radiusOffset: 42,
            alpha: 130
          }, {
            radiusOffset: 22,
            alpha: 110
          }, {
            radiusOffset: 0,
            alpha: 90
          }];
          var parent = (_this$node$parent = this.node.parent) != null ? _this$node$parent : this.node;
          for (var index = 0; index < defs.length; index++) {
            var _bandRoot$getComponen;
            var bandRoot = new Node("Level1FogBand_" + index);
            parent.addChild(bandRoot);
            bandRoot.addComponent(UITransform).setContentSize(10, 10);
            var mask = bandRoot.addComponent(Mask);
            mask.type = Mask.Type.GRAPHICS_STENCIL;
            mask.inverted = true;
            var stencil = (_bandRoot$getComponen = bandRoot.getComponent(Graphics)) != null ? _bandRoot$getComponen : bandRoot.addComponent(Graphics);
            var overlayNode = new Node('Overlay');
            bandRoot.addChild(overlayNode);
            overlayNode.addComponent(UITransform).setContentSize(10, 10);
            var overlay = overlayNode.addComponent(Graphics);
            overlay.fillColor = new Color(0, 0, 0, defs[index].alpha);
            this.level1FogBands.push({
              root: bandRoot,
              stencil: stencil,
              overlay: overlay,
              radiusOffset: defs[index].radiusOffset
            });
          }
          this.syncLevel1OverlayLayout();
        };
        _proto.ensureLevel1GuideLayer = function ensureLevel1GuideLayer() {
          var _this$level1GuideLaye2, _this$level1GuideRing, _this$level1GuideLabe, _this$level1GuideLaye3, _this$node$parent2;
          if ((_this$level1GuideLaye2 = this.level1GuideLayer) != null && _this$level1GuideLaye2.isValid && (_this$level1GuideRing = this.level1GuideRingNode) != null && _this$level1GuideRing.isValid && (_this$level1GuideLabe = this.level1GuideLabelNode) != null && _this$level1GuideLabe.isValid) {
            this.syncLevel1OverlayLayout();
            return;
          }
          (_this$level1GuideLaye3 = this.level1GuideLayer) == null || _this$level1GuideLaye3.destroy();
          var parent = (_this$node$parent2 = this.node.parent) != null ? _this$node$parent2 : this.node;
          this.level1GuideLayer = new Node('Level1GuideLayer');
          parent.addChild(this.level1GuideLayer);
          this.level1GuideLayer.addComponent(UITransform).setContentSize(10, 10);
          this.level1GuideRingNode = new Node('GuideRing');
          this.level1GuideLayer.addChild(this.level1GuideRingNode);
          this.level1GuideRingNode.addComponent(UITransform).setContentSize(96, 96);
          this.level1GuideRingGraphics = this.level1GuideRingNode.addComponent(Graphics);
          this.level1GuideLabelNode = new Node('GuideLabel');
          this.level1GuideLayer.addChild(this.level1GuideLabelNode);
          this.level1GuideLabelNode.addComponent(UITransform).setContentSize(220, 48);
          this.level1GuideLabel = this.level1GuideLabelNode.addComponent(Label);
          this.level1GuideLabel.fontSize = 28;
          this.level1GuideLabel.lineHeight = 32;
          this.level1GuideLabel.color = new Color(255, 241, 196, 255);
          this.level1GuideLabel.horizontalAlign = Label.HorizontalAlign.CENTER;
          this.level1GuideLabel.verticalAlign = Label.VerticalAlign.CENTER;
          Tween.stopAllByTarget(this.level1GuideRingNode);
          tween(this.level1GuideRingNode).repeatForever(tween(this.level1GuideRingNode).to(0.42, {
            scale: new Vec3(1.08, 1.08, 1)
          }, {
            easing: 'sineInOut'
          }).to(0.42, {
            scale: Vec3.ONE
          }, {
            easing: 'sineInOut'
          })).start();
          this.syncLevel1OverlayLayout();
        };
        _proto.ensureLevel2FogBands = function ensureLevel2FogBands() {
          var _this$node$parent3;
          var reusable = this.level2FogBands.length === 3 && this.level2FogBands.every(function (band) {
            return band.root.isValid;
          });
          if (reusable) {
            this.syncLevel2OverlayLayout();
            return;
          }
          for (var _iterator19 = _createForOfIteratorHelperLoose(this.level2FogBands), _step19; !(_step19 = _iterator19()).done;) {
            var band = _step19.value;
            band.root.destroy();
          }
          this.level2FogBands = [];
          var defs = [{
            radiusOffset: 42,
            alpha: 180
          }, {
            radiusOffset: 22,
            alpha: 160
          }, {
            radiusOffset: 0,
            alpha: 90
          }];
          var parent = (_this$node$parent3 = this.node.parent) != null ? _this$node$parent3 : this.node;
          for (var index = 0; index < defs.length; index++) {
            var _bandRoot$getComponen2;
            var bandRoot = new Node("Level2FogBand_" + index);
            parent.addChild(bandRoot);
            bandRoot.addComponent(UITransform).setContentSize(10, 10);
            var mask = bandRoot.addComponent(Mask);
            mask.type = Mask.Type.GRAPHICS_STENCIL;
            mask.inverted = true;
            var stencil = (_bandRoot$getComponen2 = bandRoot.getComponent(Graphics)) != null ? _bandRoot$getComponen2 : bandRoot.addComponent(Graphics);
            var overlayNode = new Node('Overlay');
            bandRoot.addChild(overlayNode);
            overlayNode.addComponent(UITransform).setContentSize(10, 10);
            var overlay = overlayNode.addComponent(Graphics);
            overlay.fillColor = new Color(0, 0, 0, defs[index].alpha);
            this.level2FogBands.push({
              root: bandRoot,
              stencil: stencil,
              overlay: overlay,
              radiusOffset: defs[index].radiusOffset
            });
          }
          this.syncLevel2OverlayLayout();
        };
        _proto.syncLevel2OverlayLayout = function syncLevel2OverlayLayout() {
          var _this$lineLayer, _this$particleLayer;
          var boardTransform = this.node.getComponent(UITransform);
          if (!boardTransform) {
            return;
          }
          var boardIndex = this.node.getSiblingIndex();
          var nextIndex = boardIndex + 1;
          if ((_this$lineLayer = this.lineLayer) != null && _this$lineLayer.isValid) {
            this.lineLayer.setSiblingIndex(nextIndex++);
          }
          if ((_this$particleLayer = this.particleLayer) != null && _this$particleLayer.isValid) {
            this.particleLayer.setSiblingIndex(nextIndex++);
          }
          for (var _iterator20 = _createForOfIteratorHelperLoose(this.level2FogBands), _step20; !(_step20 = _iterator20()).done;) {
            var band = _step20.value;
            if (!band.root.isValid) {
              continue;
            }
            band.root.setPosition(this.node.position);
            band.root.setScale(this.node.scale);
            band.root.setSiblingIndex(nextIndex++);
            var transform = band.root.getComponent(UITransform);
            transform == null || transform.setAnchorPoint(boardTransform.anchorPoint.x, boardTransform.anchorPoint.y);
            transform == null || transform.setContentSize(this.level1MaskSize.width, this.level1MaskSize.height);
            var overlayNode = band.root.children[0];
            var overlayTransform = overlayNode == null ? void 0 : overlayNode.getComponent(UITransform);
            overlayTransform == null || overlayTransform.setAnchorPoint(boardTransform.anchorPoint.x, boardTransform.anchorPoint.y);
            overlayTransform == null || overlayTransform.setContentSize(this.level1MaskSize.width, this.level1MaskSize.height);
            overlayNode == null || overlayNode.setPosition(0, 0, 0);
          }
          this.raisePauseNodeToFront();
        };
        _proto.drawLevel2Fog = function drawLevel2Fog() {
          var focus = this.getLevel2FogFocusPosition();
          var radius = this.getLevel2FogRadius();
          var width = this.level1MaskSize.width;
          var height = this.level1MaskSize.height;
          var left = -width * 0.5;
          var bottom = -height * 0.5;
          for (var _iterator21 = _createForOfIteratorHelperLoose(this.level2FogBands), _step21; !(_step21 = _iterator21()).done;) {
            var band = _step21.value;
            band.root.active = true;
            band.stencil.clear();
            band.stencil.fillColor = new Color(255, 255, 255, 255);
            band.stencil.circle(focus.x, focus.y, radius + band.radiusOffset);
            band.stencil.fill();
            band.overlay.clear();
            band.overlay.fillRect(left, bottom, width, height);
          }
        };
        _proto.getLevel2FogFocusPosition = function getLevel2FogFocusPosition() {
          if (this.levelId !== 2) {
            return new Vec3(0, 0, 0);
          }
          var _this$level2Area = this.level2Area,
            rowStart = _this$level2Area.rowStart,
            colStart = _this$level2Area.colStart;
          var points = [this.gridCoordToBoardPosition({
            row: rowStart + 2 + 1,
            col: colStart + 2 + 1
          }), this.gridCoordToBoardPosition({
            row: rowStart + 2 + 1,
            col: colStart + 3 + 1
          }), this.gridCoordToBoardPosition({
            row: rowStart + 3 + 1,
            col: colStart + 2 + 1
          }), this.gridCoordToBoardPosition({
            row: rowStart + 3 + 1,
            col: colStart + 3 + 1
          })];
          var sumX = points.reduce(function (sum, point) {
            return sum + point.x;
          }, 0);
          var sumY = points.reduce(function (sum, point) {
            return sum + point.y;
          }, 0);
          return new Vec3(sumX / points.length, sumY / points.length, 0);
        };
        _proto.getLevel2FogRadius = function getLevel2FogRadius() {
          var cellWidth = this.tileWidth;
          var baseRadius = this.levelId === 2 ? cellWidth : cellWidth * Math.max(0, this.spotlightBaseRadius);
          var growthPerPair = cellWidth * (this.levelId === 2 ? 1 : this.spotlightGrowthPerPair);
          return baseRadius + Math.max(0, this.clearedPairCount) * growthPerPair;
        };
        _proto.syncLevel1OverlayLayout = function syncLevel1OverlayLayout() {
          var _this$lineLayer2, _this$particleLayer2, _this$level1GuideLaye4;
          var boardTransform = this.node.getComponent(UITransform);
          if (!boardTransform) {
            return;
          }
          var boardIndex = this.node.getSiblingIndex();
          var nextIndex = boardIndex + 1;
          if ((_this$lineLayer2 = this.lineLayer) != null && _this$lineLayer2.isValid) {
            this.lineLayer.setSiblingIndex(nextIndex++);
          }
          if ((_this$particleLayer2 = this.particleLayer) != null && _this$particleLayer2.isValid) {
            this.particleLayer.setSiblingIndex(nextIndex++);
          }
          for (var _iterator22 = _createForOfIteratorHelperLoose(this.level1FogBands), _step22; !(_step22 = _iterator22()).done;) {
            var band = _step22.value;
            if (!band.root.isValid) {
              continue;
            }
            band.root.setPosition(this.node.position);
            band.root.setScale(this.node.scale);
            band.root.setSiblingIndex(nextIndex++);
            var _transform = band.root.getComponent(UITransform);
            _transform == null || _transform.setAnchorPoint(boardTransform.anchorPoint.x, boardTransform.anchorPoint.y);
            _transform == null || _transform.setContentSize(this.level1MaskSize.width, this.level1MaskSize.height);
            var overlayNode = band.root.children[0];
            var overlayTransform = overlayNode == null ? void 0 : overlayNode.getComponent(UITransform);
            overlayTransform == null || overlayTransform.setAnchorPoint(boardTransform.anchorPoint.x, boardTransform.anchorPoint.y);
            overlayTransform == null || overlayTransform.setContentSize(this.level1MaskSize.width, this.level1MaskSize.height);
            overlayNode == null || overlayNode.setPosition(0, 0, 0);
          }
          if ((_this$level1GuideLaye4 = this.level1GuideLayer) != null && _this$level1GuideLaye4.isValid) {
            this.level1GuideLayer.setPosition(this.node.position);
            this.level1GuideLayer.setScale(this.node.scale);
            this.level1GuideLayer.setSiblingIndex(nextIndex);
            var transform = this.level1GuideLayer.getComponent(UITransform);
            transform == null || transform.setAnchorPoint(boardTransform.anchorPoint.x, boardTransform.anchorPoint.y);
            transform == null || transform.setContentSize(this.level1MaskSize.width, this.level1MaskSize.height);
          }
          this.raisePauseNodeToFront();
        };
        _proto.raisePauseNodeToFront = function raisePauseNodeToFront() {
          var pauseNode = this.findPausePanelRoot(this.node.scene);
          if (!(pauseNode != null && pauseNode.parent)) {
            return;
          }
          pauseNode.setSiblingIndex(pauseNode.parent.children.length - 1);
        };
        _proto.updateLevel1Fog = function updateLevel1Fog() {
          this.ensureLevel1FogBands();
          this.syncLevel1OverlayLayout();
          var targetRadius = this.getLevel1FogTargetRadius();
          if (this.level1FogRadiusProgress <= 0) {
            this.level1FogRadiusProgress = targetRadius;
          }
          this.drawLevel1FogAtRadius(this.level1FogRadiusProgress);
        };
        _proto.updateLevel1FogAnimation = function updateLevel1FogAnimation(deltaTime) {
          if (this.levelId !== 1 || this.level1FogBands.length === 0) {
            return;
          }
          var targetRadius = this.getLevel1FogTargetRadius();
          if (this.level1FogRadiusProgress >= targetRadius) {
            return;
          }
          var growSpeed = 180;
          this.level1FogRadiusProgress = Math.min(targetRadius, this.level1FogRadiusProgress + growSpeed * deltaTime);
          this.drawLevel1FogAtRadius(this.level1FogRadiusProgress);
        };
        _proto.drawLevel1FogAtRadius = function drawLevel1FogAtRadius(radius) {
          var focus = this.getLevel1FogFocusPosition();
          var width = this.level1MaskSize.width;
          var height = this.level1MaskSize.height;
          var anchorX = 0.5;
          var anchorY = 0.5;
          var left = -width * anchorX;
          var bottom = -height * anchorY;
          for (var _iterator23 = _createForOfIteratorHelperLoose(this.level1FogBands), _step23; !(_step23 = _iterator23()).done;) {
            var band = _step23.value;
            band.root.active = true;
            band.stencil.clear();
            band.stencil.fillColor = new Color(255, 255, 255, 255);
            band.stencil.circle(focus.x, focus.y, radius + band.radiusOffset);
            band.stencil.fill();
            band.overlay.clear();
            band.overlay.fillRect(left, bottom, width, height);
          }
        };
        _proto.getLevel1FogTargetRadius = function getLevel1FogTargetRadius() {
          // 每消除一对，半径固定 +35px，并确保当前出现砖块都处于灯光内
          var initialRadius = 120;
          var radiusStep = 35;
          var pairRadius = initialRadius + Math.max(0, this.clearedPairCount) * radiusStep;

          // 首对消除前保持“单点引导灯”，只照固定目标砖块
          if (this.clearedPairCount <= 0) {
            var tutorialRadius = 62;
            this.level1FogRadiusProgress = tutorialRadius;
            this.level1FogRadiusTarget = tutorialRadius;
            return tutorialRadius;
          }
          var focus = this.getLevel1FogFocusPosition();
          var requiredRadius = pairRadius;
          var safePadding = Math.min(this.tileWidth, this.tileHeight) * 0.45;
          for (var _iterator24 = _createForOfIteratorHelperLoose(this.tiles), _step24; !(_step24 = _iterator24()).done;) {
            var tile = _step24.value;
            if (!this.isLevel1TileRevealed(tile)) {
              continue;
            }
            var dx = tile.node.position.x - focus.x;
            var dy = tile.node.position.y - focus.y;
            var distance = Math.sqrt(dx * dx + dy * dy) + safePadding;
            if (distance > requiredRadius) {
              requiredRadius = distance;
            }
          }
          this.level1FogRadiusTarget = Math.max(this.level1FogRadiusTarget, requiredRadius);
          return this.level1FogRadiusTarget;
        };
        _proto.getLevel1FogFocusPosition = function getLevel1FogFocusPosition() {
          if (this.clearedPairCount > 0) {
            return new Vec3(0, -3, 0);
          }
          var _this$getLevel1Tutori3 = this.getLevel1TutorialFirstPairCells(),
            top = _this$getLevel1Tutori3.top,
            bottom = _this$getLevel1Tutori3.bottom;
          // 首对引导：先照下方，点击下方后切到上方
          var focus = this.selectedTile && this.selectedTile.row === bottom.row && this.selectedTile.col === bottom.col ? top : bottom;
          return this.gridCoordToBoardPosition({
            row: focus.row + 1,
            col: focus.col + 1
          });
        };
        _proto.updateLevel1Guide = function updateLevel1Guide() {
          var _this$level1GuideLabe2;
          this.ensureLevel1GuideLayer();
          this.syncLevel1OverlayLayout();
          if (!this.level1GuideLayer || !this.level1GuideRingNode || !this.level1GuideRingGraphics || !this.level1GuideLabel) {
            return;
          }
          if (this.clearedPairCount > 0) {
            this.level1GuideLayer.active = false;
            return;
          }
          var targetTile = this.getLevel1GuideTargetTile();
          if (!targetTile || targetTile.removed) {
            this.level1GuideLayer.active = false;
            return;
          }
          this.level1GuideLayer.active = true;
          var targetPosition = targetTile.node.position.clone();
          this.level1GuideRingNode.setPosition(targetPosition);
          this.level1GuideRingNode.setScale(Vec3.ONE);
          this.level1GuideRingGraphics.clear();
          this.level1GuideRingGraphics.lineWidth = 5;
          this.level1GuideRingGraphics.strokeColor = new Color(255, 234, 120, 235);
          this.level1GuideRingGraphics.circle(0, 0, Math.min(this.tileWidth, this.tileHeight) * 0.35);
          this.level1GuideRingGraphics.stroke();
          this.level1GuideRingGraphics.fillColor = new Color(255, 240, 170, 48);
          this.level1GuideRingGraphics.circle(0, 0, Math.min(this.tileWidth, this.tileHeight) * 0.24);
          this.level1GuideRingGraphics.fill();
          this.level1GuideLabel.string = this.selectedTile ? '再点上方同类砖块' : '先点下方，再点上方';
          (_this$level1GuideLabe2 = this.level1GuideLabelNode) == null || _this$level1GuideLabe2.setPosition(targetPosition.x, targetPosition.y + this.tileHeight * 0.95, 0);
        };
        _proto.getLevel1GuideTargetTile = function getLevel1GuideTargetTile() {
          var _this$getLevel1Tutori4 = this.getLevel1TutorialFirstPairCells(),
            top = _this$getLevel1Tutori4.top,
            bottom = _this$getLevel1Tutori4.bottom;
          if (this.selectedTile && this.selectedTile.row === bottom.row && this.selectedTile.col === bottom.col) {
            return this.findTileByGrid(top.row, top.col);
          }
          if (this.selectedTile && this.selectedTile.row === top.row && this.selectedTile.col === top.col) {
            return this.findTileByGrid(bottom.row, bottom.col);
          }
          return this.findTileByGrid(bottom.row, bottom.col);
        };
        _proto.ensureLevel1ProgressUI = function ensureLevel1ProgressUI() {
          var _this$level1ProgressR, _this$level1ProgressR2, _this$level1ProgressR3, _this$level1ProgressF, _this$findNodeByName7, _this$level1ProgressH, _this$findNodeByName8, _this$level1ProgressN, _this$findNodeByName9, _this$level1ProgressN2, _this$level1ProgressN3, _this$level1ProgressH2, _this$level1ProgressH3, _this$level1ProgressR4, _this$level1ProgressR5;
          var scene = this.node.scene;
          if (!scene) {
            return;
          }
          this.level1ProgressRoot = (_this$level1ProgressR = this.level1ProgressRoot) != null && _this$level1ProgressR.isValid ? this.level1ProgressRoot : this.findNodeByName(scene, 'ProgressBar');
          this.level1ProgressBar = (_this$level1ProgressR2 = (_this$level1ProgressR3 = this.level1ProgressRoot) == null ? void 0 : _this$level1ProgressR3.getComponent(ProgressBar)) != null ? _this$level1ProgressR2 : null;
          this.level1ProgressFillNode = (_this$level1ProgressF = this.level1ProgressFillNode) != null && _this$level1ProgressF.isValid ? this.level1ProgressFillNode : (_this$findNodeByName7 = this.findNodeByName(this.level1ProgressRoot, 'Bar')) != null ? _this$findNodeByName7 : this.findNodeByName(scene, 'Bar');
          this.level1ProgressHero = (_this$level1ProgressH = this.level1ProgressHero) != null && _this$level1ProgressH.isValid ? this.level1ProgressHero : (_this$findNodeByName8 = this.findNodeByName(this.level1ProgressRoot, 'hero')) != null ? _this$findNodeByName8 : this.findNodeByName(scene, 'hero');
          this.level1ProgressNumber = (_this$level1ProgressN = this.level1ProgressNumber) != null && _this$level1ProgressN.isValid ? this.level1ProgressNumber : (_this$findNodeByName9 = this.findNodeByName(this.level1ProgressRoot, 'number')) != null ? _this$findNodeByName9 : this.findNodeByName(scene, 'number');
          this.level1ProgressLabel = (_this$level1ProgressN2 = (_this$level1ProgressN3 = this.level1ProgressNumber) == null ? void 0 : _this$level1ProgressN3.getComponent(Label)) != null ? _this$level1ProgressN2 : null;
          this.applyEquippedSkinToProgressHero();
          this.level1ProgressHeroAnimation = (_this$level1ProgressH2 = (_this$level1ProgressH3 = this.level1ProgressHero) == null ? void 0 : _this$level1ProgressH3.getComponent(Animation)) != null ? _this$level1ProgressH2 : null;
          if (this.level1ProgressInitialized || !this.level1ProgressHero || !this.level1ProgressNumber || !this.level1ProgressBar || !this.level1ProgressFillNode) {
            return;
          }
          var totalLength = this.level1ProgressBar.totalLength > 0 ? this.level1ProgressBar.totalLength : (_this$level1ProgressR4 = (_this$level1ProgressR5 = this.level1ProgressRoot) == null || (_this$level1ProgressR5 = _this$level1ProgressR5.getComponent(UITransform)) == null ? void 0 : _this$level1ProgressR5.width) != null ? _this$level1ProgressR4 : 0;
          this.level1ProgressTrackStartX = this.level1ProgressFillNode.position.x;
          this.level1ProgressTrackLength = totalLength;
          this.level1ProgressHeroOffsetX = this.level1ProgressHero.position.x - this.level1ProgressTrackStartX;
          this.level1ProgressNumberOffsetX = this.level1ProgressNumber.position.x - this.level1ProgressTrackStartX;
          this.level1ProgressHeroBaseY = this.level1ProgressHero.position.y;
          this.level1ProgressNumberBaseY = this.level1ProgressNumber.position.y;
          this.level1ProgressHeroBaseScale = this.level1ProgressHero.scale.clone();
          this.level1ProgressInitialized = true;
          this.playLevel1ProgressHeroAnimation(this.level1ProgressHeroIdleAnimName);
        };
        _proto.applyEquippedSkinToProgressHero = function applyEquippedSkinToProgressHero() {
          var _this$level1ProgressH4;
          if (!((_this$level1ProgressH4 = this.level1ProgressHero) != null && _this$level1ProgressH4.isValid)) {
            return;
          }
          var spriteFrame = MainMenuController.getEquippedSkinSpriteFrame();
          if (!spriteFrame) {
            return;
          }
          var sprite = this.level1ProgressHero.getComponent(Sprite);
          if (!sprite) {
            return;
          }
          sprite.spriteFrame = spriteFrame;
          sprite.color = Color.WHITE;
          sprite.grayscale = false;
        };
        _proto.updateLevel1ProgressUI = function updateLevel1ProgressUI(animated) {
          var _this27 = this;
          this.ensureLevel1ProgressUI();
          if (!this.level1ProgressInitialized || !this.level1ProgressHero || !this.level1ProgressNumber) {
            return;
          }
          var totalPairs = this.progressTotalPairs > 0 ? this.progressTotalPairs : this.resolveProgressTotalPairs();
          var ratio = Math.max(0, Math.min(1, totalPairs > 0 ? this.clearedPairCount / totalPairs : 0));
          var percent = Math.round(ratio * 100);
          var progressFrontX = this.level1ProgressTrackStartX + this.level1ProgressTrackLength * ratio;
          var heroTarget = new Vec3(progressFrontX + this.level1ProgressHeroOffsetX, this.level1ProgressHeroBaseY, this.level1ProgressHero.position.z);
          var numberTarget = new Vec3(progressFrontX + this.level1ProgressNumberOffsetX, this.level1ProgressNumberBaseY, this.level1ProgressNumber.position.z);
          if (this.level1ProgressLabel) {
            this.level1ProgressLabel.string = percent + "%";
          }
          if (this.level1ProgressBar) {
            this.level1ProgressBar.progress = ratio;
          }
          Tween.stopAllByTarget(this.level1ProgressHero);
          Tween.stopAllByTarget(this.level1ProgressNumber);
          if (!animated) {
            this.level1ProgressHero.setPosition(heroTarget);
            this.level1ProgressNumber.setPosition(numberTarget);
            this.level1ProgressHero.setScale(this.level1ProgressHeroBaseScale);
            this.level1ProgressHero.angle = 0;
            this.playLevel1ProgressHeroAnimation(this.level1ProgressHeroIdleAnimName);
            return;
          }
          var currentHeroPosition = this.level1ProgressHero.position.clone();
          var shouldPlayMoveAnim = Math.abs(heroTarget.x - currentHeroPosition.x) > 0.01;
          if (shouldPlayMoveAnim) {
            this.playLevel1ProgressHeroAnimation(this.level1ProgressHeroMoveAnimName);
          } else {
            this.playLevel1ProgressHeroAnimation(this.level1ProgressHeroIdleAnimName);
          }
          tween(this.level1ProgressHero).to(0.22, {
            position: heroTarget,
            scale: this.level1ProgressHeroBaseScale,
            angle: 0
          }, {
            easing: 'linear'
          }).call(function () {
            return _this27.playLevel1ProgressHeroAnimation(_this27.level1ProgressHeroIdleAnimName);
          }).start();
          tween(this.level1ProgressNumber).to(0.22, {
            position: numberTarget
          }, {
            easing: 'linear'
          }).start();
        };
        _proto.playLevel1ProgressHeroAnimation = function playLevel1ProgressHeroAnimation(animName) {
          var _this$level1ProgressH5,
            _this28 = this;
          if (!((_this$level1ProgressH5 = this.level1ProgressHero) != null && _this$level1ProgressH5.isValid)) {
            return;
          }
          var clipName = animName.trim().replace(/\.anim$/, '');
          if (!clipName || this.level1ProgressHeroCurrentAnim === clipName) {
            return;
          }
          this.level1ProgressHeroCurrentAnim = clipName;
          var cachedClip = this.levelAnimationClipCache.get(clipName);
          if (cachedClip) {
            this.playLoadedLevel1ProgressHeroClip(cachedClip);
            return;
          }
          var requestId = ++this.level1ProgressHeroAnimRequestId;
          resources.load("animation/" + clipName, AnimationClip, function (clipError, clip) {
            if (clipError || !clip) {
              console.warn("[LinkGameBoard] Animation clip not found: " + clipName);
              return;
            }
            _this28.levelAnimationClipCache.set(clipName, clip);
            if (requestId !== _this28.level1ProgressHeroAnimRequestId || _this28.level1ProgressHeroCurrentAnim !== clipName) {
              return;
            }
            _this28.playLoadedLevel1ProgressHeroClip(clip);
          });
        };
        _proto.playLoadedLevel1ProgressHeroClip = function playLoadedLevel1ProgressHeroClip(clip) {
          var _this$level1ProgressH6, _ref7, _this$level1ProgressH7;
          if (!((_this$level1ProgressH6 = this.level1ProgressHero) != null && _this$level1ProgressH6.isValid)) {
            return;
          }
          var animation = (_ref7 = (_this$level1ProgressH7 = this.level1ProgressHeroAnimation) != null ? _this$level1ProgressH7 : this.level1ProgressHero.getComponent(Animation)) != null ? _ref7 : this.level1ProgressHero.addComponent(Animation);
          this.level1ProgressHeroAnimation = animation;
          if (!animation.clips.includes(clip)) {
            animation.addClip(clip);
          }
          animation.defaultClip = clip;
          animation.play(clip.name);
        };
        _proto.resolveLevel1ProgressHeroAnimName = function resolveLevel1ProgressHeroAnimName(animation, animName) {
          var trimmed = animName.trim();
          if (!trimmed) {
            return null;
          }
          var candidates = trimmed.endsWith('.anim') ? [trimmed, trimmed.slice(0, -5)] : [trimmed, trimmed + ".anim"];
          for (var _i5 = 0, _candidates = candidates; _i5 < _candidates.length; _i5++) {
            var candidate = _candidates[_i5];
            if (candidate && animation.getState(candidate)) {
              return candidate;
            }
          }
          return null;
        };
        _proto.resolveAnimationClipName = function resolveAnimationClipName(animation, animName) {
          var trimmed = animName.trim();
          if (!trimmed) {
            return null;
          }
          var candidates = trimmed.endsWith('.anim') ? [trimmed, trimmed.slice(0, -5)] : [trimmed, trimmed + ".anim"];
          for (var _i6 = 0, _candidates2 = candidates; _i6 < _candidates2.length; _i6++) {
            var candidate = _candidates2[_i6];
            if (candidate && animation.getState(candidate)) {
              return candidate;
            }
          }
          return null;
        };
        _proto.resolveProgressTotalPairs = function resolveProgressTotalPairs() {
          var _this29 = this;
          if (this.levelId === 1 && this.level1PairPlan.length > 0) {
            return this.level1PairPlan.length;
          }
          if (this.levelId === 2 && this.level2PairPlan.length > 0) {
            return this.level2PairPlan.length;
          }
          var activeTiles = this.tiles.filter(function (tile) {
            return !tile.removed && !_this29.isObstacleTile(tile);
          }).length;
          return Math.max(1, Math.floor(activeTiles / 2));
        };
        _proto.playHintTileFeedback = function playHintTileFeedback(tile) {
          if (tile.removed) {
            return;
          }
          Tween.stopAllByTarget(tile.node);
          Tween.stopAllByTarget(tile.sprite.node);
          var bgSprite = this.resolveBgSprite(tile.node);
          if (bgSprite && !this.hintBgColorCache.has(tile.node)) {
            this.hintBgColorCache.set(tile.node, bgSprite.color.clone());
          }
          if (bgSprite) {
            bgSprite.color = new Color(255, 233, 110, 255);
          }
          var center = tile.node.position.clone();
          tween(tile.node).repeatForever(tween(tile.node).to(0.08, {
            position: new Vec3(center.x - 4, center.y, center.z),
            angle: -5
          }).to(0.08, {
            position: new Vec3(center.x + 4, center.y, center.z),
            angle: 5
          }).to(0.08, {
            position: new Vec3(center.x - 3, center.y, center.z),
            angle: -4
          }).to(0.08, {
            position: new Vec3(center.x + 3, center.y, center.z),
            angle: 4
          }).to(0.08, {
            position: center,
            angle: 0
          })).start();
          var raisedScale = new Vec3(tile.iconBaseScale.x * 1.12, tile.iconBaseScale.y * 1.12, tile.iconBaseScale.z);
          tween(tile.sprite.node).repeatForever(tween(tile.sprite.node).to(0.1, {
            scale: raisedScale
          }).to(0.1, {
            scale: tile.iconBaseScale.clone()
          }).to(0.1, {
            scale: raisedScale
          }).to(0.12, {
            scale: tile.iconBaseScale.clone()
          })).start();
        };
        _proto.startPersistentHint = function startPersistentHint(match) {
          this.activeHintMatch = match;
          this.drawLinkLine(match.path);
          this.playHintTileFeedback(match.first);
          this.playHintTileFeedback(match.second);
        };
        _proto.stopPersistentHint = function stopPersistentHint(clearLine) {
          if (!this.activeHintMatch) {
            if (clearLine) {
              var _this$lineGraphics;
              (_this$lineGraphics = this.lineGraphics) == null || _this$lineGraphics.clear();
            }
            return;
          }
          var first = this.activeHintMatch.first;
          var second = this.activeHintMatch.second;
          this.stopHintTileFeedback(first);
          this.stopHintTileFeedback(second);
          this.activeHintMatch = null;
          if (clearLine) {
            var _this$lineGraphics2;
            (_this$lineGraphics2 = this.lineGraphics) == null || _this$lineGraphics2.clear();
          }
        };
        _proto.stopHintTileFeedback = function stopHintTileFeedback(tile) {
          Tween.stopAllByTarget(tile.node);
          Tween.stopAllByTarget(tile.sprite.node);
          tile.node.setRotationFromEuler(0, 0, 0);
          tile.sprite.node.setScale(tile.iconBaseScale);
          var bgSprite = this.resolveBgSprite(tile.node);
          var originColor = this.hintBgColorCache.get(tile.node);
          if (bgSprite && originColor) {
            bgSprite.color = originColor;
          }
          this.hintBgColorCache["delete"](tile.node);
        };
        _proto.restorePersistentHintIfNeeded = function restorePersistentHintIfNeeded() {
          if (!this.activeHintMatch) {
            return;
          }
          if (this.activeHintMatch.first.removed || this.activeHintMatch.second.removed) {
            this.stopPersistentHint(true);
            return;
          }
          this.startPersistentHint(this.activeHintMatch);
        };
        _proto.resolveBlockPrefab = function resolveBlockPrefab() {
          var _this30 = this;
          if (this.blockPrefab) {
            return Promise.resolve(this.blockPrefab);
          }
          return new Promise(function (resolve, reject) {
            resources.load(_this30.blockPrefabPath, Prefab, function (error, prefab) {
              if (error || !prefab) {
                reject(error != null ? error : new Error("Missing prefab: " + _this30.blockPrefabPath));
                return;
              }
              resolve(prefab);
            });
          });
        };
        _proto.resolveBackSpriteFrame = function resolveBackSpriteFrame() {
          var _this31 = this;
          if (this.levelId !== 2 && !this.enableSpotlight && !this.isDarkArcLevel()) {
            return Promise.resolve(null);
          }
          return new Promise(function (resolve, reject) {
            resources.load(_this31.backPrefabPath, Prefab, function (error, prefab) {
              var _instance$getChildByN, _bgNode$getComponent, _sprite$spriteFrame;
              if (error || !prefab) {
                reject(error != null ? error : new Error("Missing back prefab: " + _this31.backPrefabPath));
                return;
              }
              var instance = instantiate(prefab);
              var bgNode = (_instance$getChildByN = instance.getChildByName('Bg')) != null ? _instance$getChildByN : instance.getChildByName('bg');
              var sprite = (_bgNode$getComponent = bgNode == null ? void 0 : bgNode.getComponent(Sprite)) != null ? _bgNode$getComponent : null;
              var frame = (_sprite$spriteFrame = sprite == null ? void 0 : sprite.spriteFrame) != null ? _sprite$spriteFrame : null;
              instance.destroy();
              resolve(frame);
            });
          });
        };
        _proto.resolveOptionalPrefab = function resolveOptionalPrefab(path) {
          if (!path) {
            return Promise.resolve(null);
          }
          return new Promise(function (resolve) {
            resources.load(path, Prefab, function (error, prefab) {
              if (error || !prefab) {
                console.warn("[LinkGameBoard] Optional prefab not found: " + path);
                resolve(null);
                return;
              }
              resolve(prefab);
            });
          });
        };
        _proto.resolveIceBlockSpriteFrame = function resolveIceBlockSpriteFrame() {
          var _this32 = this;
          if (!this.isIceLevel()) {
            return Promise.resolve(null);
          }
          return new Promise(function (resolve) {
            resources.load(_this32.iceBlockPrefabPath, Prefab, function (error, prefab) {
              var _instance$getChildByN2, _ref8, _iceNode$getComponent, _iceNode$getComponent2, _instance$getComponen;
              if (error || !prefab) {
                console.warn("[LinkGameBoard] Missing ice block prefab: " + _this32.iceBlockPrefabPath);
                resolve(null);
                return;
              }
              var instance = instantiate(prefab);
              var iceNode = (_instance$getChildByN2 = instance.getChildByName('ice')) != null ? _instance$getChildByN2 : instance;
              var frame = (_ref8 = (_iceNode$getComponent = (_iceNode$getComponent2 = iceNode.getComponent(Sprite)) == null ? void 0 : _iceNode$getComponent2.spriteFrame) != null ? _iceNode$getComponent : (_instance$getComponen = instance.getComponent(Sprite)) == null ? void 0 : _instance$getComponen.spriteFrame) != null ? _ref8 : null;
              instance.destroy();
              resolve(frame);
            });
          });
        };
        _proto.resolveIceBreakClip = function resolveIceBreakClip() {
          if (!this.isIceLevel()) {
            return Promise.resolve(null);
          }
          return new Promise(function (resolve) {
            resources.load('animation/ice', AnimationClip, function (error, clip) {
              if (error || !clip) {
                console.warn('[LinkGameBoard] Missing ice break animation: animation/ice');
                resolve(null);
                return;
              }
              resolve(clip);
            });
          });
        };
        _proto.loadCardFrames = function loadCardFrames() {
          var _this33 = this;
          return new Promise(function (resolve, reject) {
            resources.loadDir(_this33.cardsPath, SpriteFrame, function (error, frames) {
              if (error || !frames) {
                reject(error != null ? error : new Error("Missing card frames: " + _this33.cardsPath));
                return;
              }
              var sortedFrames = frames.sort(function (a, b) {
                return a.name.localeCompare(b.name, undefined, {
                  numeric: true
                });
              });
              var requiredTypeCount = _this33.typeCount > 0 ? _this33.typeCount : sortedFrames.length;
              if (sortedFrames.length < requiredTypeCount) {
                reject(new Error("Need " + _this33.typeCount + " card frames, got " + sortedFrames.length));
                return;
              }
              resolve(sortedFrames.slice(0, requiredTypeCount));
            });
          });
        };
        _proto.clearGeneratedTiles = function clearGeneratedTiles() {
          var _this$lineLayer3,
            _this$particleGraphic,
            _this$particleLayer3,
            _this34 = this;
          this.stopConveyorChainSfx();
          this.stopConveyorDecorAnimation();
          this.stopPersistentHint(true);
          for (var _i7 = 0, _arr = [].concat(this.node.children); _i7 < _arr.length; _i7++) {
            var child = _arr[_i7];
            if (child.name.startsWith('Tile_') || child.name === 'TileLayer') {
              child.destroy();
            }
          }
          this.clearLinkLine();
          (_this$lineLayer3 = this.lineLayer) == null || _this$lineLayer3.destroy();
          this.lineLayer = null;
          this.lineGraphics = null;
          this.clearParticles = [];
          (_this$particleGraphic = this.particleGraphics) == null || _this$particleGraphic.clear();
          (_this$particleLayer3 = this.particleLayer) == null || _this$particleLayer3.destroy();
          this.particleLayer = null;
          this.particleGraphics = null;
          this.tiles = [];
          this.boardSlotPositions = [];
          this.grid = Array.from({
            length: this.rows
          }, function () {
            return Array(_this34.columns).fill(null);
          });
          this.level1PairPlan = [];
          this.level2PairPlan = [];
          this.level2LitCells.clear();
          this.darkArcCells.clear();
          this.darkArcTileNodes.clear();
          this.darkMaskCells.clear();
          this.darkMaskTileNodes.clear();
          this.darkMaskOverlayNodes.clear();
          this.darkMaskCooldownUntil.clear();
          this.darkMaskAnimatingNodes.clear();
          this.frozenTileNodes.clear();
          this.obstacleCells.clear();
          this.obstacleTileNodes.clear();
          this.level2BackSpriteFrame = null;
          this.iceBlockPrefab = null;
          this.obstaclePrefab = null;
          this.minePrefab = null;
          this.blackPrefab = null;
          this.iceBlockSpriteFrame = null;
          this.iceBreakClip = null;
          this.level1RevealIndex = 0;
          this.level1FogRadiusProgress = 0;
          this.level1FogRadiusTarget = 0;
          this.clearLevel1Presentation();
          this.resetLevel2PresentationState();
          this.clearTransientEffectNodes();
        };
        _proto.clearTransientEffectNodes = function clearTransientEffectNodes() {
          var _this$node$parent4;
          var parent = (_this$node$parent4 = this.node.parent) != null ? _this$node$parent4 : this.node;
          var effectParents = parent === this.node ? [this.node] : [parent, this.node];
          for (var _i8 = 0, _effectParents = effectParents; _i8 < _effectParents.length; _i8++) {
            var effectParent = _effectParents[_i8];
            for (var _i9 = 0, _arr2 = [].concat(effectParent.children); _i9 < _arr2.length; _i9++) {
              var child = _arr2[_i9];
              if (child.name.startsWith('CoinDrop_') || child.name.startsWith('BlockClearEffect_') || child.name.startsWith('IceBreakEffect_') || child.name.startsWith('MineWarning_')) {
                child.destroy();
              }
            }
          }
        };
        _proto.isFogMaskedLevel = function isFogMaskedLevel() {
          return this.levelId === 2 || this.levelId >= 3 && this.levelId <= 6 && this.enableSpotlight;
        };
        _proto.isDarkArcLevel = function isDarkArcLevel() {
          return this.levelId >= 11 && this.levelId <= 20;
        };
        _proto.isDarkMaskLevel = function isDarkMaskLevel() {
          return this.levelId >= 21 && this.levelId <= 30;
        };
        _proto.isIceLevel = function isIceLevel() {
          return this.levelId === 15 || this.levelId === 16 || this.levelId === 25 || this.levelId === 26;
        };
        _proto.isObstacleLevel = function isObstacleLevel() {
          return this.levelId === 17 || this.levelId === 18 || this.levelId === 27 || this.levelId === 28;
        };
        _proto.isMineLevel = function isMineLevel() {
          return this.levelId === 19 || this.levelId === 20 || this.levelId === 29 || this.levelId === 30;
        };
        _proto.createDeck = function createDeck() {
          var _this35 = this;
          if (this.levelId === 1 || this.levelId === 2) {
            return new Array(this.rows * this.columns).fill(-1);
          }
          var totalTiles = this.rows * this.columns;
          var obstacleIndexes = new Set(this.getObstacleCoordsForCurrentLevel().map(function (coord) {
            return coord.row * _this35.columns + coord.col;
          }));
          var playableTileCount = totalTiles - obstacleIndexes.size;
          var pairCount = Math.floor(playableTileCount / 2);
          var deck = [];
          for (var typeId = 0; typeId < this.typeCount; typeId++) {
            if (deck.length + 2 > pairCount * 2) {
              break;
            }
            deck.push(typeId, typeId);
          }
          for (var pairIndex = this.typeCount; pairIndex < pairCount; pairIndex++) {
            var _typeId = Math.floor(Math.random() * this.typeCount);
            deck.push(_typeId, _typeId);
          }
          this.shuffle(deck);
          if (this.levelId >= 7 && this.levelId <= 12) {
            this.spreadSameTypePairs(deck);
          }
          var fullDeck = new Array(totalTiles).fill(-1);
          var deckIndex = 0;
          for (var index = 0; index < totalTiles; index++) {
            if (obstacleIndexes.has(index)) {
              fullDeck[index] = -2;
            } else {
              var _deck$deckIndex;
              fullDeck[index] = (_deck$deckIndex = deck[deckIndex++]) != null ? _deck$deckIndex : 0;
            }
          }
          return fullDeck;
        };
        _proto.spreadSameTypePairs = function spreadSameTypePairs(deck) {
          var totalTiles = this.rows * this.columns;
          var byType = new Map();
          for (var _iterator25 = _createForOfIteratorHelperLoose(deck), _step25; !(_step25 = _iterator25()).done;) {
            var _byType$get;
            var typeId = _step25.value;
            var list = (_byType$get = byType.get(typeId)) != null ? _byType$get : [];
            list.push(typeId);
            byType.set(typeId, list);
          }
          var freeIndexes = Array.from({
            length: totalTiles
          }, function (_, index) {
            return index;
          });
          var placed = new Array(totalTiles).fill(-1);
          var typeIds = [].concat(byType.keys());
          this.shuffle(typeIds);
          var minDistance = Math.max(4, Math.min(7, Math.floor(this.levelId * 0.72)));
          for (var _iterator26 = _createForOfIteratorHelperLoose(typeIds), _step26; !(_step26 = _iterator26()).done;) {
            var _byType$get$length, _byType$get2;
            var _typeId2 = _step26.value;
            var count = (_byType$get$length = (_byType$get2 = byType.get(_typeId2)) == null ? void 0 : _byType$get2.length) != null ? _byType$get$length : 0;
            for (var pair = 0; pair < Math.floor(count / 2); pair++) {
              if (freeIndexes.length < 2) {
                break;
              }
              var _this$pickSeparatedFr = this.pickSeparatedFreeIndexes(freeIndexes, minDistance),
                firstIndex = _this$pickSeparatedFr[0],
                secondIndex = _this$pickSeparatedFr[1];
              placed[firstIndex] = _typeId2;
              placed[secondIndex] = _typeId2;
              this.removeFreeIndex(freeIndexes, firstIndex);
              this.removeFreeIndex(freeIndexes, secondIndex);
            }
          }
          for (var index = 0; index < deck.length; index++) {
            deck[index] = placed[index] !== -1 ? placed[index] : deck[index];
          }
          this.shuffleLightlyWithinRows(deck);
        };
        _proto.pickSeparatedFreeIndexes = function pickSeparatedFreeIndexes(freeIndexes, minDistance) {
          var bestFirst = freeIndexes[0];
          var bestSecond = freeIndexes[freeIndexes.length - 1];
          var bestDistance = -1;
          for (var attempt = 0; attempt < 80; attempt++) {
            var first = freeIndexes[Math.floor(Math.random() * freeIndexes.length)];
            var second = freeIndexes[Math.floor(Math.random() * freeIndexes.length)];
            if (first === second) {
              continue;
            }
            var distance = this.gridIndexDistance(first, second);
            if (distance >= minDistance) {
              return [first, second];
            }
            if (distance > bestDistance) {
              bestFirst = first;
              bestSecond = second;
              bestDistance = distance;
            }
          }
          return [bestFirst, bestSecond];
        };
        _proto.removeFreeIndex = function removeFreeIndex(freeIndexes, value) {
          var index = freeIndexes.indexOf(value);
          if (index >= 0) {
            freeIndexes.splice(index, 1);
          }
        };
        _proto.gridIndexDistance = function gridIndexDistance(first, second) {
          var firstRow = Math.floor(first / this.columns);
          var firstCol = first % this.columns;
          var secondRow = Math.floor(second / this.columns);
          var secondCol = second % this.columns;
          return Math.abs(firstRow - secondRow) + Math.abs(firstCol - secondCol);
        };
        _proto.shuffleLightlyWithinRows = function shuffleLightlyWithinRows(deck) {
          for (var row = 0; row < this.rows; row++) {
            if (Math.random() > 0.38) {
              continue;
            }
            var firstCol = Math.floor(Math.random() * this.columns);
            var secondCol = Math.floor(Math.random() * this.columns);
            if (firstCol === secondCol) {
              continue;
            }
            var firstIndex = row * this.columns + firstCol;
            var secondIndex = row * this.columns + secondCol;
            var _ref9 = [deck[secondIndex], deck[firstIndex]];
            deck[firstIndex] = _ref9[0];
            deck[secondIndex] = _ref9[1];
          }
        };
        _proto.createTiles = function createTiles(deck) {
          var _this36 = this;
          var _loop = function _loop() {
            var _bgSprite$spriteFrame;
            var row = Math.floor(index / _this36.columns);
            var col = index % _this36.columns;
            var initialType = deck[index];
            var isObstacle = initialType === -2;
            var isHidden = initialType < 0 && !isObstacle;
            var node = _this36.createTileNode(row, col);
            var sprite = _this36.resolveIconSprite(node);
            var bgSprite = _this36.resolveBgSprite(node);
            _this36.prepareIconNode(sprite.node);
            var button = node.getComponent(Button);
            if (button) {
              button.enabled = false;
            }
            var tile = {
              node: node,
              sprite: sprite,
              bgSprite: bgSprite,
              bgBaseSpriteFrame: (_bgSprite$spriteFrame = bgSprite == null ? void 0 : bgSprite.spriteFrame) != null ? _bgSprite$spriteFrame : null,
              iceOverlayNode: null,
              obstacleOverlayNode: null,
              kind: isObstacle ? 'obstacle' : 'normal',
              iconBasePosition: sprite.node.position.clone(),
              iconBaseScale: sprite.node.scale.clone(),
              row: row,
              col: col,
              typeId: initialType < 0 ? 0 : initialType,
              removed: isHidden
            };
            if (isHidden) {
              _this36.setTileHidden(tile);
            } else {
              _this36.applyTileType(tile, tile.typeId);
              _this36.grid[row][col] = tile;
            }
            if (isObstacle) {
              _this36.disableNodeInputRecursively(node);
            } else {
              node.on(Node.EventType.TOUCH_END, function () {
                return _this36.onTileTouched(tile);
              }, _this36);
            }
            _this36.node.addChild(node);
            _this36.tiles.push(tile);
          };
          for (var index = 0; index < deck.length; index++) {
            _loop();
          }
          this.refreshBoardSlotPositions();
          this.syncTileRenderOrder();
        };
        _proto.refreshBoardSlotPositions = function refreshBoardSlotPositions() {
          var _this37 = this;
          var layout = this.node.getComponent(Layout);
          layout == null || layout.updateLayout();
          this.boardSlotPositions = Array.from({
            length: this.rows
          }, function () {
            return Array.from({
              length: _this37.columns
            }, function () {
              return Vec3.ZERO.clone();
            });
          });
          for (var _iterator27 = _createForOfIteratorHelperLoose(this.tiles), _step27; !(_step27 = _iterator27()).done;) {
            var tile = _step27.value;
            if (tile.row < 0 || tile.row >= this.rows || tile.col < 0 || tile.col >= this.columns) {
              continue;
            }
            this.boardSlotPositions[tile.row][tile.col] = tile.node.position.clone();
          }
        };
        _proto.createTileNode = function createTileNode(row, col) {
          var _node$getComponent;
          var node = this.blockPrefab ? instantiate(this.blockPrefab) : new Node();
          node.name = "Tile_" + row + "_" + col;
          node.active = true;
          node.setScale(Vec3.ONE);
          var transform = (_node$getComponent = node.getComponent(UITransform)) != null ? _node$getComponent : node.addComponent(UITransform);
          var layout = this.node.getComponent(Layout);
          var cellSize = layout == null ? void 0 : layout.cellSize;
          var width = cellSize && cellSize.width > 0 ? cellSize.width : this.tileWidth;
          var height = cellSize && cellSize.height > 0 ? cellSize.height : this.tileHeight;
          transform.setContentSize(width, height);
          this.fitTileBaseVisuals(node, width, height);
          return node;
        };
        _proto.fitTileBaseVisuals = function fitTileBaseVisuals(tileNode, width, height) {
          var _tileNode$getChildByN;
          var bgNode = (_tileNode$getChildByN = tileNode.getChildByName('Bg')) != null ? _tileNode$getChildByN : tileNode.getChildByName('bg');
          var bgTransform = bgNode == null ? void 0 : bgNode.getComponent(UITransform);
          if (bgTransform) {
            bgTransform.setContentSize(width, height);
          }
        };
        _proto.syncTileRenderOrder = function syncTileRenderOrder(positionOverrides) {
          var _this38 = this;
          if (positionOverrides === void 0) {
            positionOverrides = null;
          }
          var activeTiles = this.tiles.filter(function (tile) {
            return !tile.removed && tile.node.parent === _this38.node;
          });
          activeTiles.sort(function (left, right) {
            var _positionOverrides$ge, _positionOverrides, _positionOverrides$ge2, _positionOverrides2;
            var leftPos = (_positionOverrides$ge = (_positionOverrides = positionOverrides) == null ? void 0 : _positionOverrides.get(left.node)) != null ? _positionOverrides$ge : left.node.position;
            var rightPos = (_positionOverrides$ge2 = (_positionOverrides2 = positionOverrides) == null ? void 0 : _positionOverrides2.get(right.node)) != null ? _positionOverrides$ge2 : right.node.position;
            var yDiff = rightPos.y - leftPos.y;
            if (Math.abs(yDiff) > 0.001) {
              return yDiff;
            }
            return leftPos.x - rightPos.x;
          });
          for (var index = 0; index < activeTiles.length; index++) {
            activeTiles[index].node.setSiblingIndex(index);
          }
        };
        _proto.applyTileType = function applyTileType(tile, typeId) {
          tile.typeId = typeId;
          tile.removed = false;
          tile.node.active = true;
          this.setTileOpacity(tile, 255);
          if (tile.bgSprite && tile.bgBaseSpriteFrame) {
            tile.bgSprite.spriteFrame = tile.bgBaseSpriteFrame;
            tile.bgSprite.color = this.normalColor;
          }
          tile.sprite.spriteFrame = this.cardFrames[typeId];
          tile.sprite.sizeMode = Sprite.SizeMode.TRIMMED;
          tile.sprite.enabled = true;
          tile.sprite.color = this.normalColor;
          this.fitIconToTile(tile);
          tile.node.setScale(Vec3.ONE);
          if (this.isObstacleTile(tile)) {
            this.updateObstacleTileVisual(tile);
            return;
          }
          if (this.isFrozenTile(tile)) {
            this.updateFrozenTileVisual(tile);
          } else {
            this.clearIceOverlay(tile);
            this.clearObstacleOverlay(tile);
          }
        };
        _proto.setTileHidden = function setTileHidden(tile) {
          tile.removed = true;
          tile.node.off(Node.EventType.TOUCH_END);
          this.clearIceOverlay(tile);
          this.clearObstacleOverlay(tile);
          tile.sprite.enabled = false;
          tile.sprite.spriteFrame = null;
          tile.sprite.color = this.normalColor;
          if (tile.bgSprite && tile.bgBaseSpriteFrame) {
            tile.bgSprite.enabled = true;
            tile.bgSprite.spriteFrame = tile.bgBaseSpriteFrame;
            tile.bgSprite.color = this.normalColor;
          }
          tile.sprite.node.setScale(tile.iconBaseScale.clone());
          tile.sprite.node.setPosition(tile.iconBasePosition);
          tile.node.setRotationFromEuler(0, 0, 0);
          tile.node.setScale(Vec3.ONE);
          this.setTileOpacity(tile, 0);
        };
        _proto.setupLevelBoardState = function setupLevelBoardState() {
          if (this.levelId === 1) {
            this.setupLevel1Board();
            return;
          }
          if (this.levelId === 2) {
            this.setupLevel2Board();
            return;
          }
          if (this.isDarkArcLevel()) {
            this.setupDarkArcBoard();
          }
          if (this.isObstacleLevel()) {
            this.setupObstacleBoard();
          }
          if (this.isIceLevel()) {
            this.setupIceBoard();
          }
          if (this.isDarkMaskLevel()) {
            this.setupDarkMaskBoard();
          }
        };
        _proto.setupDarkArcBoard = function setupDarkArcBoard() {
          this.darkArcCells.clear();
          this.darkArcTileNodes.clear();
          for (var _iterator28 = _createForOfIteratorHelperLoose(this.getDarkArcCoordsForCurrentLevel()), _step28; !(_step28 = _iterator28()).done;) {
            var coord = _step28.value;
            this.darkArcCells.add(this.makeGridKey(coord.row, coord.col));
          }
          for (var _iterator29 = _createForOfIteratorHelperLoose(this.tiles), _step29; !(_step29 = _iterator29()).done;) {
            var tile = _step29.value;
            if (tile.removed) {
              continue;
            }
            if (this.darkArcCells.has(this.makeGridKey(tile.row, tile.col))) {
              this.darkArcTileNodes.add(tile.node);
            }
            this.updateDarkArcTileVisual(tile);
          }
        };
        _proto.getDarkArcCoordsForCurrentLevel = function getDarkArcCoordsForCurrentLevel() {
          var baseCoords = [{
            row: 6,
            col: 1
          }, {
            row: 7,
            col: 1
          }, {
            row: 6,
            col: 2
          }, {
            row: 7,
            col: 2
          }, {
            row: 6,
            col: 5
          }, {
            row: 7,
            col: 5
          }, {
            row: 6,
            col: 6
          }, {
            row: 7,
            col: 6
          }];
          if (this.levelId === 11) {
            return baseCoords;
          }
          var level12Coords = [].concat(baseCoords, [{
            row: 0,
            col: 0
          }, {
            row: 0,
            col: this.columns - 1
          }, {
            row: this.rows - 1,
            col: 0
          }, {
            row: this.rows - 1,
            col: this.columns - 1
          }]);
          if (this.levelId === 12 || this.levelId === 13 || this.levelId === 15 || this.levelId === 17 || this.levelId === 19) {
            return level12Coords;
          }
          if (this.levelId === 14 || this.levelId === 16) {
            return [].concat(level12Coords, [{
              row: 0,
              col: 1
            }, {
              row: 1,
              col: 0
            }, {
              row: 0,
              col: this.columns - 2
            }, {
              row: 1,
              col: this.columns - 1
            }, {
              row: this.rows - 2,
              col: 0
            }, {
              row: this.rows - 1,
              col: 1
            }, {
              row: this.rows - 2,
              col: this.columns - 1
            }, {
              row: this.rows - 1,
              col: this.columns - 2
            }]);
          }
          if (this.levelId === 18 || this.levelId === 20) {
            var lastRow = this.rows - 1;
            var lastCol = this.columns - 1;
            var midTopRowA = Math.floor(this.rows / 2) - 1;
            var midTopRowB = Math.floor(this.rows / 2);
            var midLeftColA = Math.floor(this.columns / 2) - 1;
            var midLeftColB = Math.floor(this.columns / 2);
            var coords = [{
              row: 0,
              col: 0
            }, {
              row: 0,
              col: 1
            }, {
              row: 1,
              col: 0
            }, {
              row: 0,
              col: lastCol
            }, {
              row: 0,
              col: lastCol - 1
            }, {
              row: 1,
              col: lastCol
            }, {
              row: lastRow,
              col: 0
            }, {
              row: lastRow - 1,
              col: 0
            }, {
              row: lastRow,
              col: 1
            }, {
              row: lastRow,
              col: lastCol
            }, {
              row: lastRow - 1,
              col: lastCol
            }, {
              row: lastRow,
              col: lastCol - 1
            }, {
              row: 0,
              col: midLeftColA
            }, {
              row: 0,
              col: midLeftColB
            }, {
              row: lastRow,
              col: midLeftColA
            }, {
              row: lastRow,
              col: midLeftColB
            }, {
              row: midTopRowA,
              col: 0
            }, {
              row: midTopRowB,
              col: 0
            }, {
              row: midTopRowA,
              col: lastCol
            }, {
              row: midTopRowB,
              col: lastCol
            }];
            if (this.levelId === 20) {
              return coords.filter(function (coord) {
                var isMiddleSide = (coord.row === midTopRowA || coord.row === midTopRowB) && (coord.col === 0 || coord.col === lastCol);
                return !isMiddleSide;
              });
            }
            return coords;
          }
          return baseCoords;
        };
        _proto.setupDarkMaskBoard = function setupDarkMaskBoard() {
          this.darkMaskCells.clear();
          this.darkMaskTileNodes.clear();
          this.darkMaskCooldownUntil.clear();
          for (var _iterator30 = _createForOfIteratorHelperLoose(this.getDarkMaskCoordsForCurrentLevel()), _step30; !(_step30 = _iterator30()).done;) {
            var coord = _step30.value;
            this.darkMaskCells.add(this.makeGridKey(coord.row, coord.col));
          }
          for (var _iterator31 = _createForOfIteratorHelperLoose(this.tiles), _step31; !(_step31 = _iterator31()).done;) {
            var tile = _step31.value;
            if (tile.removed || this.isObstacleTile(tile)) {
              continue;
            }
            if (this.darkMaskCells.has(this.makeGridKey(tile.row, tile.col))) {
              this.darkMaskTileNodes.add(tile.node);
              this.ensureDarkMaskOverlay(tile);
            } else {
              this.clearDarkMaskOverlay(tile);
            }
          }
        };
        _proto.getDarkMaskCoordsForCurrentLevel = function getDarkMaskCoordsForCurrentLevel() {
          var _this39 = this;
          var baseDarkCoords = [{
            row: 6,
            col: 1
          }, {
            row: 7,
            col: 1
          }, {
            row: 6,
            col: 2
          }, {
            row: 7,
            col: 2
          }, {
            row: 6,
            col: 5
          }, {
            row: 7,
            col: 5
          }, {
            row: 6,
            col: 6
          }, {
            row: 7,
            col: 6
          }];
          var cornerCoords = [{
            row: 0,
            col: 0
          }, {
            row: 0,
            col: this.columns - 1
          }, {
            row: this.rows - 1,
            col: 0
          }, {
            row: this.rows - 1,
            col: this.columns - 1
          }];
          var expandedCornerCoords = [].concat(cornerCoords, [{
            row: 0,
            col: 1
          }, {
            row: 1,
            col: 0
          }, {
            row: 0,
            col: this.columns - 2
          }, {
            row: 1,
            col: this.columns - 1
          }, {
            row: this.rows - 2,
            col: 0
          }, {
            row: this.rows - 1,
            col: 1
          }, {
            row: this.rows - 2,
            col: this.columns - 1
          }, {
            row: this.rows - 1,
            col: this.columns - 2
          }]);
          var level18LikeCoords = function level18LikeCoords() {
            var lastRow = _this39.rows - 1;
            var lastCol = _this39.columns - 1;
            var midTopRowA = Math.floor(_this39.rows / 2) - 1;
            var midTopRowB = Math.floor(_this39.rows / 2);
            var midLeftColA = Math.floor(_this39.columns / 2) - 1;
            var midLeftColB = Math.floor(_this39.columns / 2);
            return [{
              row: 0,
              col: 0
            }, {
              row: 0,
              col: 1
            }, {
              row: 1,
              col: 0
            }, {
              row: 0,
              col: lastCol
            }, {
              row: 0,
              col: lastCol - 1
            }, {
              row: 1,
              col: lastCol
            }, {
              row: lastRow,
              col: 0
            }, {
              row: lastRow - 1,
              col: 0
            }, {
              row: lastRow,
              col: 1
            }, {
              row: lastRow,
              col: lastCol
            }, {
              row: lastRow - 1,
              col: lastCol
            }, {
              row: lastRow,
              col: lastCol - 1
            }, {
              row: 0,
              col: midLeftColA
            }, {
              row: 0,
              col: midLeftColB
            }, {
              row: lastRow,
              col: midLeftColA
            }, {
              row: lastRow,
              col: midLeftColB
            }, {
              row: midTopRowA,
              col: 0
            }, {
              row: midTopRowB,
              col: 0
            }, {
              row: midTopRowA,
              col: lastCol
            }, {
              row: midTopRowB,
              col: lastCol
            }];
          };
          var level20LikeCoords = function level20LikeCoords() {
            var lastCol = _this39.columns - 1;
            var midTopRowA = Math.floor(_this39.rows / 2) - 1;
            var midTopRowB = Math.floor(_this39.rows / 2);
            return level18LikeCoords().filter(function (coord) {
              var isMiddleSide = (coord.row === midTopRowA || coord.row === midTopRowB) && (coord.col === 0 || coord.col === lastCol);
              return !isMiddleSide;
            });
          };
          switch (this.levelId) {
            case 21:
              return baseDarkCoords;
            case 22:
            case 23:
            case 25:
            case 27:
            case 29:
              return [].concat(baseDarkCoords, cornerCoords);
            case 24:
            case 26:
              return [].concat(baseDarkCoords, expandedCornerCoords);
            case 28:
              return level18LikeCoords();
            case 30:
              return level20LikeCoords();
            default:
              return [];
          }
        };
        _proto.ensureDarkMaskOverlay = function ensureDarkMaskOverlay(tile) {
          var _overlay$getComponent2;
          var existing = this.darkMaskOverlayNodes.get(tile.node);
          if (existing != null && existing.isValid) {
            existing.active = true;
            this.syncDarkMaskOverlay(tile, existing);
            existing.setSiblingIndex(tile.node.children.length - 1);
            return existing;
          }
          var overlay = this.blackPrefab ? instantiate(this.blackPrefab) : new Node('DarkMaskOverlay');
          overlay.name = 'DarkMaskOverlay';
          tile.node.addChild(overlay);
          (_overlay$getComponent2 = overlay.getComponent(UITransform)) != null ? _overlay$getComponent2 : overlay.addComponent(UITransform);
          overlay.setPosition(Vec3.ZERO);
          this.syncDarkMaskOverlay(tile, overlay);
          overlay.setSiblingIndex(tile.node.children.length - 1);
          this.darkMaskOverlayNodes.set(tile.node, overlay);
          return overlay;
        };
        _proto.syncDarkMaskOverlay = function syncDarkMaskOverlay(tile, overlay) {
          var _overlay$getComponent3;
          var width = this.tileWidth;
          var height = this.tileHeight;
          var transform = (_overlay$getComponent3 = overlay.getComponent(UITransform)) != null ? _overlay$getComponent3 : overlay.addComponent(UITransform);
          transform.setContentSize(width, height);
          transform.setAnchorPoint(0.5, 0.5);
          overlay.setPosition(Vec3.ZERO);
          overlay.setScale(Vec3.ONE);
          this.fitDarkMaskPrefabVisual(overlay, width, height);
        };
        _proto.fitDarkMaskPrefabVisual = function fitDarkMaskPrefabVisual(overlay, width, height) {
          var _ref10, _overlay$getChildByNa2, _visual$getComponent, _visual$getComponent2;
          var visual = (_ref10 = (_overlay$getChildByNa2 = overlay.getChildByName('black')) != null ? _overlay$getChildByNa2 : overlay.getChildByName('Black')) != null ? _ref10 : overlay;
          var visualTransform = (_visual$getComponent = visual.getComponent(UITransform)) != null ? _visual$getComponent : visual.addComponent(UITransform);
          visualTransform.setContentSize(width, height);
          visual.setPosition(Vec3.ZERO);
          visual.setScale(Vec3.ONE);
          var opacity = (_visual$getComponent2 = visual.getComponent(UIOpacity)) != null ? _visual$getComponent2 : visual.addComponent(UIOpacity);
          opacity.opacity = 255;
        };
        _proto.clearDarkMaskOverlay = function clearDarkMaskOverlay(tile) {
          var overlay = this.darkMaskOverlayNodes.get(tile.node);
          if (overlay != null && overlay.isValid) {
            overlay.destroy();
          }
          this.darkMaskOverlayNodes["delete"](tile.node);
          this.darkMaskCooldownUntil["delete"](tile.node);
          this.darkMaskAnimatingNodes["delete"](tile.node);
          this.darkMaskTileNodes["delete"](tile.node);
        };
        _proto.isDarkMaskTile = function isDarkMaskTile(tile) {
          return this.darkMaskTileNodes.has(tile.node);
        };
        _proto.handleDarkMaskProbeTouch = function handleDarkMaskProbeTouch(tile) {
          var _this$darkMaskCooldow,
            _this40 = this;
          if (!this.isDarkMaskTile(tile)) {
            return false;
          }
          var now = Date.now() / 1000;
          var cooldownUntil = (_this$darkMaskCooldow = this.darkMaskCooldownUntil.get(tile.node)) != null ? _this$darkMaskCooldow : 0;
          if (now < cooldownUntil) {
            return false;
          }
          if (this.darkMaskAnimatingNodes.has(tile.node)) {
            return true;
          }
          this.playTileTypeSfx(tile);
          this.darkMaskCooldownUntil["delete"](tile.node);
          this.darkMaskAnimatingNodes.add(tile.node);
          var overlay = this.ensureDarkMaskOverlay(tile);
          this.playDarkMaskRevealAnimation(overlay, function () {
            _this40.darkMaskAnimatingNodes["delete"](tile.node);
            if (!tile.removed && _this40.isDarkMaskTile(tile)) {
              _this40.darkMaskCooldownUntil.set(tile.node, Date.now() / 1000 + 3);
            }
          });
          return true;
        };
        _proto.playDarkMaskRevealAnimation = function playDarkMaskRevealAnimation(overlay, onComplete) {
          var _ref11, _overlay$getChildByNa3, _baseVisual$getCompon;
          var baseVisual = (_ref11 = (_overlay$getChildByNa3 = overlay.getChildByName('black')) != null ? _overlay$getChildByNa3 : overlay.getChildByName('Black')) != null ? _ref11 : overlay;
          var baseOpacity = (_baseVisual$getCompon = baseVisual.getComponent(UIOpacity)) != null ? _baseVisual$getCompon : baseVisual.addComponent(UIOpacity);
          var revealDuration = 0.8;
          var holdDuration = 0.22;
          var hideDuration = 0.65;
          Tween.stopAllByTarget(baseOpacity);
          baseOpacity.opacity = 255;
          tween(baseOpacity).delay(1).to(revealDuration, {
            opacity: 0
          }, {
            easing: 'sineOut'
          }).delay(holdDuration).to(hideDuration, {
            opacity: 255
          }, {
            easing: 'sineInOut'
          }).call(function () {
            return onComplete();
          }).start();
        };
        _proto.getObstacleCoordsForCurrentLevel = function getObstacleCoordsForCurrentLevel() {
          if (this.levelId === 17 || this.levelId === 27) {
            return [{
              row: 6,
              col: 1
            }, {
              row: 7,
              col: 1
            }, {
              row: 6,
              col: 2
            }, {
              row: 7,
              col: 2
            }, {
              row: 6,
              col: 5
            }, {
              row: 7,
              col: 5
            }, {
              row: 6,
              col: 6
            }, {
              row: 7,
              col: 6
            }];
          }
          if (this.levelId === 18 || this.levelId === 28) {
            var topRow = Math.floor(this.rows / 2) - 1;
            var bottomRow = Math.floor(this.rows / 2);
            var coords = [];
            for (var col = 0; col < this.columns; col++) {
              coords.push({
                row: topRow,
                col: col
              }, {
                row: bottomRow,
                col: col
              });
            }
            return coords;
          }
          return [];
        };
        _proto.setupObstacleBoard = function setupObstacleBoard() {
          this.obstacleCells.clear();
          this.obstacleTileNodes.clear();
          for (var _iterator32 = _createForOfIteratorHelperLoose(this.getObstacleCoordsForCurrentLevel()), _step32; !(_step32 = _iterator32()).done;) {
            var coord = _step32.value;
            this.obstacleCells.add(this.makeGridKey(coord.row, coord.col));
          }
          for (var _iterator33 = _createForOfIteratorHelperLoose(this.tiles), _step33; !(_step33 = _iterator33()).done;) {
            var tile = _step33.value;
            if (tile.removed) {
              continue;
            }
            if (this.obstacleCells.has(this.makeGridKey(tile.row, tile.col))) {
              tile.kind = 'obstacle';
              this.obstacleTileNodes.add(tile.node);
              this.disableNodeInputRecursively(tile.node);
              this.updateObstacleTileVisual(tile);
            }
          }
        };
        _proto.setupIceBoard = function setupIceBoard() {
          var _this41 = this;
          this.frozenTileNodes.clear();
          var candidates = this.tiles.filter(function (tile) {
            if (tile.removed || _this41.darkArcTileNodes.has(tile.node) || _this41.isObstacleTile(tile)) {
              return false;
            }
            return !_this41.isInConveyorRing(tile.row, tile.col);
          });
          this.shuffle(candidates);
          var iceCount = Math.min(candidates.length, this.levelId === 15 || this.levelId === 25 ? 10 : 12);
          for (var index = 0; index < iceCount; index++) {
            this.frozenTileNodes.add(candidates[index].node);
            this.updateFrozenTileVisual(candidates[index]);
          }
        };
        _proto.isInConveyorRing = function isInConveyorRing(row, col) {
          if (this.levelId !== 13 && this.levelId !== 14 && this.levelId !== 23 && this.levelId !== 24) {
            return false;
          }
          return this.getConveyorRingCoords().some(function (coord) {
            return coord.row === row && coord.col === col;
          });
        };
        _proto.setupLevel1Board = function setupLevel1Board() {
          this.buildLevel1PairPlan();
          this.revealLevel1PairsForCurrentStage(false);
        };
        _proto.buildLevel1PairPlan = function buildLevel1PairPlan() {
          var _this$level1Area = this.level1Area,
            rowStart = _this$level1Area.rowStart,
            colStart = _this$level1Area.colStart,
            rows = _this$level1Area.rows,
            cols = _this$level1Area.cols;
          if (this.rows < rowStart + rows || this.columns < colStart + cols) {
            this.level1PairPlan = [];
            this.level1RevealIndex = 0;
            this.level1FogRadiusProgress = 0;
            this.level1FogRadiusTarget = 0;
            console.warn('[LinkGameBoard] Level1 area exceeds board size.');
            return;
          }
          var rs = rowStart;
          var cs = colStart;
          var pairCoords = [
          // Stage 0: 先在中心附近给出 3 对，避免一开始就把范围拉太大
          [rs + 1, cs + 1, rs + 2, cs + 1], [rs + 1, cs + 2, rs + 2, cs + 2], [rs + 1, cs + 0, rs + 2, cs + 3],
          // Stage 1: 再补镜像穿插对，增强一点点辨识难度
          [rs + 1, cs + 3, rs + 2, cs + 0],
          // Stage 2: 扩展为上下交叉对
          [rs + 0, cs + 1, rs + 3, cs + 2], [rs + 0, cs + 2, rs + 3, cs + 1],
          // Stage 3: 收尾两对对角边角
          [rs + 0, cs + 0, rs + 3, cs + 3], [rs + 0, cs + 3, rs + 3, cs + 0]];
          var usableTypeCount = Math.max(1, this.typeCount);
          this.level1PairPlan = pairCoords.map(function (_ref12, index) {
            var r1 = _ref12[0],
              c1 = _ref12[1],
              r2 = _ref12[2],
              c2 = _ref12[3];
            return {
              first: {
                row: r1,
                col: c1
              },
              second: {
                row: r2,
                col: c2
              },
              typeId: index % usableTypeCount
            };
          });
          this.level1RevealIndex = 0;
          this.level1FogRadiusProgress = 0;
          this.level1FogRadiusTarget = 0;
        };
        _proto.setupLevel2Board = function setupLevel2Board() {
          this.buildLevel2PairPlan();
          for (var _iterator34 = _createForOfIteratorHelperLoose(this.level2PairPlan), _step34; !(_step34 = _iterator34()).done;) {
            var pair = _step34.value;
            this.revealLevel2Tile(pair.first.row, pair.first.col, pair.typeId);
            this.revealLevel2Tile(pair.second.row, pair.second.col, pair.typeId);
          }
          this.updateLevel2LitCells();
          this.ensureLevel2OpeningMatch();
        };
        _proto.ensureLevel2OpeningMatch = function ensureLevel2OpeningMatch() {
          var _this$level2Area2 = this.level2Area,
            rowStart = _this$level2Area2.rowStart,
            colStart = _this$level2Area2.colStart;
          var topLeft = this.findTileByGrid(rowStart + 2, colStart + 2);
          var topRight = this.findTileByGrid(rowStart + 2, colStart + 3);
          var bottomLeft = this.findTileByGrid(rowStart + 3, colStart + 2);
          var bottomRight = this.findTileByGrid(rowStart + 3, colStart + 3);
          if (!topLeft || !topRight || !bottomLeft || !bottomRight) {
            return;
          }
          var topType = topLeft.typeId;
          var bottomType = this.typeCount > 1 ? (topType + 1) % this.typeCount : topType;
          this.applyTileType(topLeft, topType);
          this.applyTileType(topRight, topType);
          this.applyTileType(bottomLeft, bottomType);
          this.applyTileType(bottomRight, bottomType);
        };
        _proto.isLevel2OpeningCenterTile = function isLevel2OpeningCenterTile(tile) {
          var _this$level2Area3 = this.level2Area,
            rowStart = _this$level2Area3.rowStart,
            colStart = _this$level2Area3.colStart;
          var isCenterRow = tile.row === rowStart + 2 || tile.row === rowStart + 3;
          var isCenterCol = tile.col === colStart + 2 || tile.col === colStart + 3;
          return isCenterRow && isCenterCol;
        };
        _proto.buildLevel2PairPlan = function buildLevel2PairPlan() {
          var _this$level2Area4 = this.level2Area,
            rowStart = _this$level2Area4.rowStart,
            colStart = _this$level2Area4.colStart,
            rows = _this$level2Area4.rows,
            cols = _this$level2Area4.cols;
          if (this.rows < rowStart + rows || this.columns < colStart + cols) {
            this.level2PairPlan = [];
            console.warn('[LinkGameBoard] Level2 area exceeds board size.');
            return;
          }
          var centerRow = rowStart + (rows - 1) / 2;
          var centerCol = colStart + (cols - 1) / 2;
          var scoredPairs = [];
          for (var localRow = 0; localRow < rows; localRow++) {
            var boardRow = rowStart + localRow;
            var columnPairs = void 0;
            if (localRow === 2 || localRow === 3) {
              var restColumns = [0, 1, 4, 5];
              this.shuffle(restColumns);
              columnPairs = [[restColumns[0], restColumns[1]], [restColumns[2], restColumns[3]], [2, 3]];
            } else {
              var localColumns = [0, 1, 2, 3, 4, 5];
              this.shuffle(localColumns);
              columnPairs = [[localColumns[0], localColumns[1]], [localColumns[2], localColumns[3]], [localColumns[4], localColumns[5]]];
            }
            for (var _iterator35 = _createForOfIteratorHelperLoose(columnPairs), _step35; !(_step35 = _iterator35()).done;) {
              var _step35$value = _step35.value,
                firstCol = _step35$value[0],
                secondCol = _step35$value[1];
              var first = {
                row: boardRow,
                col: colStart + firstCol
              };
              var second = {
                row: boardRow,
                col: colStart + secondCol
              };
              var midRow = (first.row + second.row) / 2;
              var midCol = (first.col + second.col) / 2;
              var score = Math.abs(midRow - centerRow) + Math.abs(midCol - centerCol);
              scoredPairs.push({
                first: first,
                second: second,
                score: score
              });
            }
          }
          scoredPairs.sort(function (left, right) {
            return left.score - right.score;
          });
          var typePool = [];
          var usableTypeCount = Math.max(1, this.typeCount);
          for (var index = 0; index < scoredPairs.length; index++) {
            typePool.push(index % usableTypeCount);
          }
          this.shuffle(typePool);
          this.level2PairPlan = scoredPairs.map(function (pair, index) {
            return {
              first: pair.first,
              second: pair.second,
              typeId: typePool[index]
            };
          });
        };
        _proto.revealLevel2Tile = function revealLevel2Tile(row, col, typeId) {
          var tile = this.findTileByGrid(row, col);
          if (!tile) {
            return null;
          }
          this.applyTileType(tile, typeId);
          this.grid[row][col] = tile;
          return tile;
        };
        _proto.updateLevel2LitCells = function updateLevel2LitCells() {
          if (this.levelId !== 2) {
            this.level2LitCells.clear();
            return;
          }
          var next = new Set();
          var focus = this.getLevel2FogFocusPosition();
          var radius = this.getLevel2FogRadius();
          for (var _iterator36 = _createForOfIteratorHelperLoose(this.tiles), _step36; !(_step36 = _iterator36()).done;) {
            var tile = _step36.value;
            if (tile.removed) {
              continue;
            }
            if (this.isLevel2OpeningCenterTile(tile) || this.isTileFullyInsideSpotlightCircle(tile, focus, radius)) {
              next.add(this.makeGridKey(tile.row, tile.col));
            }
          }
          this.level2LitCells = next;
        };
        _proto.revealLevel1PairsForCurrentStage = function revealLevel1PairsForCurrentStage(playAnimation) {
          if (this.levelId !== 1 || this.level1PairPlan.length === 0) {
            return;
          }
          var stageIndex = this.getLevel1StageIndex();
          var clampedStage = Math.min(stageIndex, this.level1StagePairTargets.length - 1);
          var targetPairCount = this.level1StagePairTargets[clampedStage];
          var revealedTiles = this.revealLevel1PairsTo(targetPairCount);
          if (playAnimation && revealedTiles.length > 0) {
            this.playLevel1RevealAnimation(revealedTiles);
          }
        };
        _proto.revealLevel1PairsTo = function revealLevel1PairsTo(targetPairCount) {
          var revealed = [];
          while (this.level1RevealIndex < targetPairCount && this.level1RevealIndex < this.level1PairPlan.length) {
            var pair = this.level1PairPlan[this.level1RevealIndex];
            this.level1RevealIndex++;
            revealed.push.apply(revealed, this.revealLevel1Pair(pair));
          }
          return revealed;
        };
        _proto.revealLevel1Pair = function revealLevel1Pair(pair) {
          var revealed = [];
          var first = this.revealLevel1Tile(pair.first.row, pair.first.col, pair.typeId);
          if (first) {
            revealed.push(first);
          }
          var second = this.revealLevel1Tile(pair.second.row, pair.second.col, pair.typeId);
          if (second) {
            revealed.push(second);
          }
          return revealed;
        };
        _proto.revealLevel1Tile = function revealLevel1Tile(row, col, typeId) {
          var tile = this.findTileByGrid(row, col);
          if (!tile || !tile.removed) {
            return null;
          }
          this.applyTileType(tile, typeId);
          this.grid[row][col] = tile;
          return tile;
        };
        _proto.getLevel1StageIndex = function getLevel1StageIndex() {
          if (this.clearedPairCount >= 5) {
            return 3;
          }
          if (this.clearedPairCount >= 3) {
            return 2;
          }
          if (this.clearedPairCount >= 1) {
            return 1;
          }
          return 0;
        };
        _proto.playLevel1RevealAnimation = function playLevel1RevealAnimation(revealedTiles) {
          for (var _iterator37 = _createForOfIteratorHelperLoose(revealedTiles), _step37; !(_step37 = _iterator37()).done;) {
            var _tile$node$getCompone;
            var tile = _step37.value;
            var opacity = (_tile$node$getCompone = tile.node.getComponent(UIOpacity)) != null ? _tile$node$getCompone : tile.node.addComponent(UIOpacity);
            opacity.opacity = 0;
            tile.node.setScale(new Vec3(0.84, 0.84, 1));
            Tween.stopAllByTarget(tile.node);
            Tween.stopAllByTarget(opacity);
            tween(tile.node).parallel(tween(tile.node).to(0.18, {
              scale: Vec3.ONE
            }, {
              easing: 'quadOut'
            }), tween(opacity).to(0.18, {
              opacity: 255
            })).start();
          }
        };
        _proto.findTileByGrid = function findTileByGrid(row, col) {
          for (var _iterator38 = _createForOfIteratorHelperLoose(this.tiles), _step38; !(_step38 = _iterator38()).done;) {
            var tile = _step38.value;
            if (tile.row === row && tile.col === col) {
              return tile;
            }
          }
          return null;
        };
        _proto.fitIconToTile = function fitIconToTile(tile) {
          var _frameRect$width, _frameRect$height, _frame$name$toLowerCa, _frame$name;
          var sprite = tile.sprite;
          var transform = sprite.node.getComponent(UITransform);
          if (!transform || this.iconMaxWidth <= 0 || this.iconMaxHeight <= 0) {
            sprite.node.setScale(Vec3.ONE);
            sprite.node.setPosition(tile.iconBasePosition);
            return;
          }
          var frame = sprite.spriteFrame;
          var frameRect = frame == null ? void 0 : frame.rect;
          var sourceWidth = (_frameRect$width = frameRect == null ? void 0 : frameRect.width) != null ? _frameRect$width : transform.contentSize.width;
          var sourceHeight = (_frameRect$height = frameRect == null ? void 0 : frameRect.height) != null ? _frameRect$height : transform.contentSize.height;
          if (sourceWidth <= 0 || sourceHeight <= 0) {
            sprite.node.setScale(Vec3.ONE);
            sprite.node.setPosition(tile.iconBasePosition);
            return;
          }
          transform.setContentSize(sourceWidth, sourceHeight);
          var scale = Math.min(this.iconMaxWidth / sourceWidth, this.iconMaxHeight / sourceHeight);
          var frameName = (_frame$name$toLowerCa = frame == null || (_frame$name = frame.name) == null ? void 0 : _frame$name.toLowerCase()) != null ? _frame$name$toLowerCa : '';
          if (frameName === 'car') {
            scale *= 1.5;
          }
          var iconScaleBoost = {
            trunk: 1.12,
            pushcar: 1.12,
            water: 1.12,
            branch: 1.12,
            tree: 1.12,
            wood: 1.12,
            snow: 1.12
          };
          if (iconScaleBoost[frameName]) {
            scale *= iconScaleBoost[frameName];
          }
          tile.iconBaseScale.set(scale, scale, 1);
          sprite.node.setScale(tile.iconBaseScale);
          var offset = frame == null ? void 0 : frame.offset;
          var offsetX = offset ? offset.x * scale : 0;
          var offsetY = offset ? offset.y * scale : 0;
          sprite.node.setPosition(tile.iconBasePosition.x + offsetX, tile.iconBasePosition.y + offsetY, tile.iconBasePosition.z);
        };
        _proto.onTileTouched = function onTileTouched(tile) {
          if (this.inputLocked || this.popupInputLock || this.pausePanelOpen || tile.removed) {
            return;
          }
          if (this.explodedMineTileNodes.has(tile.node)) {
            return;
          }
          if (!this.isTileInSpotlight(tile)) {
            this.playSfx('碰撞', this.sfxVolume * 2, ['collision']);
            this.triggerVibration(26);
            this.playSingleTileShake(tile);
            return;
          }
          if (this.isObstacleTile(tile)) {
            return;
          }
          if (this.isFrozenTile(tile)) {
            this.playSfx(this.iceClickSfxName, this.sfxVolume * 1.25, ['冰块']);
            this.triggerVibration(16);
            this.playSingleTileShake(tile);
            return;
          }
          if (!this.isTileClickableForCurrentLevel(tile)) {
            this.updateLevel1Presentation();
            return;
          }
          if (this.selectedTile === tile) {
            if (!this.isDarkMaskTile(tile)) {
              this.playSameTypeShake(tile.typeId, false);
            }
            this.deselectTile(tile);
            if (this.isDarkMaskTile(tile)) {
              // Manual deselect of dark-mask tile always re-enters quiet window.
              this.darkMaskCooldownUntil["delete"](tile.node);
              this.darkMaskCooldownUntil.set(tile.node, Date.now() / 1000 + 3);
            }
            this.resetClickCount();
            return;
          }
          if (this.isDarkMaskTile(tile) && this.handleDarkMaskProbeTouch(tile)) {
            return;
          }
          this.playSfx(this.clickSfxName, this.sfxVolume * 1.35, ['点击', 'click']);
          this.playTileClickPulse(tile);
          this.triggerVibration(18);
          this.clearLinkLine();
          if (!this.selectedTile) {
            this.selectTile(tile);
            return;
          }
          var firstTile = this.selectedTile;
          if (firstTile.typeId !== tile.typeId) {
            this.handleFailedMatch(firstTile, tile);
            return;
          }
          var path = this.findPath(firstTile, tile);
          if (!path) {
            this.handleFailedMatch(firstTile, tile);
            return;
          }
          var firstIsMine = this.mineTileNodes.has(firstTile.node) && !this.explodedMineTileNodes.has(firstTile.node);
          var secondIsMine = this.mineTileNodes.has(tile.node) && !this.explodedMineTileNodes.has(tile.node);
          if (firstIsMine || secondIsMine) {
            this.triggerMineExplosion(firstIsMine ? firstTile : tile);
            return;
          }
          this.clearMatchedTiles(firstTile, tile, path);
        };
        _proto.isDoubleClick = function isDoubleClick(tile) {
          var now = Date.now() / 1000;
          return this.lastTouchedTile === tile && now - this.lastTouchTime <= this.doubleClickInterval;
        };
        _proto.selectTile = function selectTile(tile) {
          if (this.selectedTile && this.selectedTile !== tile) {
            this.deselectTile(this.selectedTile);
          }
          this.selectedTile = tile;
          this.applySelectedTileBackground(tile);
          this.playIconScale(tile, this.selectedIconScale);
          this.updateLevel1Presentation();
        };
        _proto.playTileClickPulse = function playTileClickPulse(tile) {
          Tween.stopAllByTarget(tile.node);
          tile.node.angle = 0;
          tween(tile.node).to(0.07, {
            scale: new Vec3(1.1, 1.1, 1)
          }, {
            easing: 'quadOut'
          }).to(0.08, {
            scale: Vec3.ONE
          }, {
            easing: 'quadIn'
          }).start();
        };
        _proto.deselectTile = function deselectTile(tile) {
          if (tile.removed) {
            return;
          }
          this.playIconScale(tile, 1);
          this.restoreTileBackground(tile);
          if (this.selectedTile === tile) {
            this.selectedTile = null;
          }
          this.updateLevel1Presentation();
        };
        _proto.handleFailedMatch = function handleFailedMatch(firstTile, secondTile) {
          var _this42 = this;
          this.inputLocked = true;
          this.resetClickCount();
          this.playErrorFeedback(firstTile, secondTile);
          this.playRandomWrongSfx();
          this.triggerVibration([30, 40, 30]);
          this.loseLife();
          if (this.currentLives <= 1) {
            this.preloadLevelAnimationClip('sad');
          }
          this.scheduleOnce(function () {
            if (!firstTile.removed) {
              firstTile.sprite.color = _this42.normalColor;
              _this42.restoreTileBackground(firstTile);
              _this42.playIconScale(firstTile, 1);
            }
            if (!secondTile.removed) {
              secondTile.sprite.color = _this42.normalColor;
              _this42.restoreTileBackground(secondTile);
              _this42.playIconScale(secondTile, 1);
            }
            _this42.selectedTile = null;
            _this42.inputLocked = _this42.currentLives <= 0;
            _this42.resetClickCount();
            _this42.restorePersistentHintIfNeeded();
            _this42.updateLevel1Presentation();
          }, 0.26);
        };
        _proto.resetClickCount = function resetClickCount() {
          this.lastTouchedTile = null;
          this.lastTouchTime = 0;
        };
        _proto.playErrorFeedback = function playErrorFeedback(firstTile, secondTile) {
          this.playErrorTileFeedback(firstTile);
          this.playErrorTileFeedback(secondTile);
        };
        _proto.playErrorTileFeedback = function playErrorTileFeedback(tile) {
          tile.sprite.color = this.mismatchColor;
          Tween.stopAllByTarget(tile.node);
          var center = tile.node.position.clone();
          tween(tile.node).to(0.045, {
            position: new Vec3(center.x - 7, center.y, center.z)
          }).to(0.045, {
            position: new Vec3(center.x + 7, center.y, center.z)
          }).to(0.045, {
            position: new Vec3(center.x - 5, center.y, center.z)
          }).to(0.045, {
            position: new Vec3(center.x + 5, center.y, center.z)
          }).to(0.045, {
            position: center
          }).start();
          Tween.stopAllByTarget(tile.sprite.node);
          var glowScale = new Vec3(tile.iconBaseScale.x * 1.18, tile.iconBaseScale.y * 1.18, tile.iconBaseScale.z);
          tween(tile.sprite.node).to(0.06, {
            scale: glowScale
          }).to(0.08, {
            scale: tile.iconBaseScale.clone()
          }).start();
        };
        _proto.clearMatchedTiles = function clearMatchedTiles(firstTile, secondTile, path) {
          var _this43 = this;
          var removedHintPair = this.isInActiveHintPair(firstTile, secondTile);
          if (removedHintPair) {
            this.stopPersistentHint(true);
          }
          this.inputLocked = true;
          this.selectedTile = null;
          if (this.willClearFinalPair()) {
            this.preloadLevelAnimationClip('happy');
          }
          this.grid[firstTile.row][firstTile.col] = null;
          this.grid[secondTile.row][secondTile.col] = null;
          this.playLinkSfx();
          this.playRemoveSfx(firstTile.typeId);
          this.triggerVibration(42);
          this.drawLinkLine(path);
          this.spawnClearParticles(firstTile);
          this.spawnClearParticles(secondTile);
          this.playBlockClearAnimation(firstTile);
          this.playBlockClearAnimation(secondTile);
          this.tryDropCoinForPair(firstTile, secondTile);
          this.playClearFeedback(firstTile);
          this.playClearFeedback(secondTile);
          this.scheduleOnce(function () {
            _this43.clearLinkLine();
            _this43.hideTile(firstTile);
            _this43.hideTile(secondTile);
            _this43.clearedPairCount++;
            if (_this43.isClearingFinalPairSoon()) {
              _this43.preloadLevelAnimationClip('happy');
            }
            var darkArcTilesToReveal = _this43.collectDarkArcNeighborsOfRemoved(firstTile, secondTile);
            var frozenTilesToBreak = _this43.collectFrozenNeighborsOfRemoved(firstTile, secondTile);
            _this43.updateLevel1ProgressUI(true);
            _this43.revealLevel1PairsForCurrentStage(true);
            _this43.updateSpotlightState();
            var finishClear = function finishClear() {
              _this43.playDarkArcRevealTiles(darkArcTilesToReveal);
              _this43.playFrozenBreakTiles(frozenTilesToBreak);
              _this43.inputLocked = false;
              if (_this43.hasClearedAllMatchTiles()) {
                _this43.updateLevel1Presentation();
                _this43.showWinPopup();
                return;
              }
              if (!_this43.hasAnyAvailableMatch()) {
                if (_this43.levelId <= 3 && _this43.recoverEarlyLevelDeadlock()) {
                  _this43.refreshPersistentHintAfterBoardMotion();
                  _this43.updateLevel1Presentation();
                  return;
                }
                _this43.updateLevel1Presentation();
                _this43.showDeadPopup();
                return;
              }
              _this43.refreshPersistentHintAfterBoardMotion();
              _this43.updateLevel1Presentation();
            };
            var postBoardAction = function postBoardAction() {
              if (_this43.shouldRunConveyorAfterClear()) {
                _this43.applyConveyorRotationAfterClear(finishClear);
                return;
              }
              finishClear();
            };
            if (_this43.getBoardMotionModeForCurrentLevel() !== 'none') {
              _this43.applyBoardMotionAfterClear(postBoardAction);
            } else {
              postBoardAction();
            }
          }, 0.16);
        };
        _proto.shouldRunConveyorAfterClear = function shouldRunConveyorAfterClear() {
          return this.levelId === 13 || this.levelId === 14 || this.levelId === 23 || this.levelId === 24;
        };
        _proto.isClearingFinalPairSoon = function isClearingFinalPairSoon() {
          var totalPairs = this.progressTotalPairs > 0 ? this.progressTotalPairs : this.resolveProgressTotalPairs();
          return totalPairs > 0 && this.clearedPairCount >= totalPairs;
        };
        _proto.willClearFinalPair = function willClearFinalPair() {
          var totalPairs = this.progressTotalPairs > 0 ? this.progressTotalPairs : this.resolveProgressTotalPairs();
          return totalPairs > 0 && this.clearedPairCount + 1 >= totalPairs;
        };
        _proto.applyConveyorRotationAfterClear = function applyConveyorRotationAfterClear(onComplete) {
          var _this44 = this;
          var ring = this.getConveyorRingCoords();
          if (ring.length < 2) {
            onComplete();
            return;
          }
          var current = ring.map(function (coord) {
            var _this44$grid$coord$ro, _this44$grid$coord$ro2;
            return (_this44$grid$coord$ro = (_this44$grid$coord$ro2 = _this44.grid[coord.row]) == null ? void 0 : _this44$grid$coord$ro2[coord.col]) != null ? _this44$grid$coord$ro : null;
          });
          var shifted = new Array(current.length).fill(null);
          for (var index = 0; index < current.length; index++) {
            var nextIndex = (index + 1) % current.length;
            shifted[nextIndex] = current[index];
          }
          var moves = [];
          for (var _index = 0; _index < ring.length; _index++) {
            var coord = ring[_index];
            this.grid[coord.row][coord.col] = shifted[_index];
            var tile = shifted[_index];
            if (!tile) {
              continue;
            }
            tile.row = coord.row;
            tile.col = coord.col;
            moves.push({
              tile: tile,
              toRow: coord.row,
              toCol: coord.col,
              position: this.gridCoordToBoardPosition({
                row: coord.row + 1,
                col: coord.col + 1
              })
            });
          }
          if (moves.length === 0) {
            onComplete();
            return;
          }
          var targetPositions = new Map();
          for (var _i10 = 0, _moves = moves; _i10 < _moves.length; _i10++) {
            var move = _moves[_i10];
            targetPositions.set(move.tile.node, move.position);
          }
          this.syncTileRenderOrder(targetPositions);
          this.playConveyorChainSfx();
          this.playConveyorDecorAnimation();
          this.triggerVibration([35, 30, 35]);
          var completed = 0;
          for (var _i11 = 0, _moves2 = moves; _i11 < _moves2.length; _i11++) {
            var _move = _moves2[_i11];
            Tween.stopAllByTarget(_move.tile.node);
            tween(_move.tile.node).to(0.22, {
              position: _move.position
            }, {
              easing: 'quadInOut'
            }).call(function () {
              completed++;
              if (completed === moves.length) {
                _this44.stopConveyorChainSfx();
                _this44.stopConveyorDecorAnimation();
                _this44.syncTileRenderOrder();
                onComplete();
              }
            }).start();
          }
        };
        _proto.getConveyorRingCoords = function getConveyorRingCoords() {
          var centerColStart = Math.floor((this.columns - 4) / 2);
          var centerRowStart = Math.floor((this.rows - 4) / 2);
          var rowEnd = centerRowStart + 3;
          var colEnd = centerColStart + 3;
          var coords = [];
          for (var col = centerColStart; col <= colEnd; col++) {
            coords.push({
              row: centerRowStart,
              col: col
            });
          }
          for (var row = centerRowStart + 1; row <= rowEnd - 1; row++) {
            coords.push({
              row: row,
              col: colEnd
            });
          }
          for (var _col = colEnd; _col >= centerColStart; _col--) {
            coords.push({
              row: rowEnd,
              col: _col
            });
          }
          for (var _row = rowEnd - 1; _row >= centerRowStart + 1; _row--) {
            coords.push({
              row: _row,
              col: centerColStart
            });
          }
          return coords;
        };
        _proto.playConveyorChainSfx = function playConveyorChainSfx() {
          var _this45 = this;
          if (!this.sfxEnabled) {
            return;
          }
          this.loadSfxClip('机械链条音', function (clip) {
            var source = _this45.ensureConveyorAudioSource();
            source.stop();
            source.loop = true;
            source.clip = clip;
            source.volume = Math.min(_this45.sfxVolume * _this45.sfxVolumeBoost * 1.2, 1);
            source.play();
          }, ['chain']);
        };
        _proto.stopConveyorChainSfx = function stopConveyorChainSfx() {
          var _this$conveyorAudioSo;
          (_this$conveyorAudioSo = this.conveyorAudioSource) == null || _this$conveyorAudioSo.stop();
        };
        _proto.playConveyorDecorAnimation = function playConveyorDecorAnimation() {
          var _this$conveyorDecorCl;
          var animation = this.ensureConveyorDecorAnimation();
          if (!animation) {
            return;
          }
          animation.enabled = true;
          var clipName = (_this$conveyorDecorCl = this.conveyorDecorClipName) != null ? _this$conveyorDecorCl : this.resolveAnimationClipName(animation, 'chuansongdai.anim');
          this.conveyorDecorClipName = clipName;
          if (!clipName) {
            if (!this.conveyorDecorStarted) {
              animation.play();
              this.conveyorDecorStarted = true;
              return;
            }
            animation.enabled = true;
            animation.resume();
            return;
          }
          if (!this.conveyorDecorStarted) {
            animation.play(clipName);
            var _state = animation.getState(clipName);
            if (_state) {
              var duration = _state.duration > 0 ? _state.duration : 1;
              _state.time = this.conveyorDecorPlayhead % duration;
              _state.sample();
            }
            this.conveyorDecorStarted = true;
            return;
          }
          var state = animation.getState(clipName);
          if (state) {
            animation.enabled = true;
            state.resume();
          } else {
            animation.enabled = true;
            animation.resume();
          }
        };
        _proto.stopConveyorDecorAnimation = function stopConveyorDecorAnimation() {
          var animation = this.conveyorDecorAnimation;
          if (!animation) {
            return;
          }
          var clipName = this.conveyorDecorClipName;
          if (clipName) {
            var state = animation.getState(clipName);
            if (state) {
              var duration = state.duration > 0 ? state.duration : 1;
              this.conveyorDecorPlayhead = state.time % duration;
            }
          }
          if (clipName) {
            var _state2 = animation.getState(clipName);
            if (_state2) {
              _state2.pause();
              animation.enabled = false;
              return;
            }
          }
          animation.pause();
          animation.enabled = false;
        };
        _proto.resetConveyorDecorState = function resetConveyorDecorState() {
          this.conveyorDecorClipName = null;
          this.conveyorDecorPlayhead = 0;
          this.conveyorDecorStarted = false;
          if (this.conveyorDecorAnimation) {
            this.conveyorDecorAnimation.stop();
            this.conveyorDecorAnimation.enabled = false;
          }
        };
        _proto.ensureConveyorDecorAnimation = function ensureConveyorDecorAnimation() {
          var _this$conveyorDecorAn, _ref13, _conveyorNode$getComp;
          if ((_this$conveyorDecorAn = this.conveyorDecorAnimation) != null && _this$conveyorDecorAn.isValid) {
            return this.conveyorDecorAnimation;
          }
          var conveyorNode = this.findNodeByName(this.node.scene, 'chuansongdai');
          this.conveyorDecorAnimation = (_ref13 = (_conveyorNode$getComp = conveyorNode == null ? void 0 : conveyorNode.getComponent(Animation)) != null ? _conveyorNode$getComp : conveyorNode == null ? void 0 : conveyorNode.getComponentInChildren(Animation)) != null ? _ref13 : null;
          if (this.conveyorDecorAnimation) {
            this.conveyorDecorAnimation.enabled = false;
            this.conveyorDecorAnimation.playOnLoad = false;
            this.conveyorDecorClipName = this.resolveAnimationClipName(this.conveyorDecorAnimation, 'chuansongdai.anim');
            this.conveyorDecorAnimation.stop();
            var clipName = this.conveyorDecorClipName;
            if (clipName) {
              var state = this.conveyorDecorAnimation.getState(clipName);
              if (state) {
                state.time = this.conveyorDecorPlayhead;
                state.sample();
                state.pause();
              }
            }
            this.conveyorDecorAnimation.enabled = false;
          }
          return this.conveyorDecorAnimation;
        };
        _proto.isInActiveHintPair = function isInActiveHintPair(firstTile, secondTile) {
          if (!this.activeHintMatch) {
            return false;
          }
          var hintA = this.activeHintMatch.first;
          var hintB = this.activeHintMatch.second;
          return firstTile === hintA && secondTile === hintB || firstTile === hintB && secondTile === hintA;
        };
        _proto.playClearFeedback = function playClearFeedback(tile) {
          tile.sprite.color = this.normalColor;
          Tween.stopAllByTarget(tile.node);
          tween(tile.node).to(0.14, {
            scale: new Vec3(0.72, 0.72, 1)
          }).start();
        };
        _proto.collectDarkArcNeighborsOfRemoved = function collectDarkArcNeighborsOfRemoved(firstTile, secondTile) {
          if (!this.isDarkArcLevel() || this.darkArcTileNodes.size === 0) {
            return [];
          }
          var removedCoords = [{
            row: firstTile.row,
            col: firstTile.col
          }, {
            row: secondTile.row,
            col: secondTile.col
          }];
          var revealedTiles = [];
          var neighborOffsets = [{
            row: -1,
            col: 0
          }, {
            row: 1,
            col: 0
          }, {
            row: 0,
            col: -1
          }, {
            row: 0,
            col: 1
          }];
          for (var _i12 = 0, _removedCoords = removedCoords; _i12 < _removedCoords.length; _i12++) {
            var coord = _removedCoords[_i12];
            for (var _iterator39 = _createForOfIteratorHelperLoose(neighborOffsets), _step39; !(_step39 = _iterator39()).done;) {
              var offset = _step39.value;
              var row = coord.row + offset.row;
              var col = coord.col + offset.col;
              var tile = this.findTileByGrid(row, col);
              if (tile && !tile.removed && this.darkArcTileNodes.has(tile.node)) {
                if (revealedTiles.indexOf(tile) === -1) {
                  revealedTiles.push(tile);
                }
              }
            }
          }
          return revealedTiles;
        };
        _proto.playDarkArcRevealTiles = function playDarkArcRevealTiles(revealedTiles) {
          for (var _iterator40 = _createForOfIteratorHelperLoose(revealedTiles), _step40; !(_step40 = _iterator40()).done;) {
            var tile = _step40.value;
            if (tile.removed) {
              continue;
            }
            this.darkArcTileNodes["delete"](tile.node);
            this.updateDarkArcTileVisual(tile);
          }
        };
        _proto.collectFrozenNeighborsOfRemoved = function collectFrozenNeighborsOfRemoved(firstTile, secondTile) {
          if (!this.isIceLevel() || this.frozenTileNodes.size === 0) {
            return [];
          }
          var removedCoords = [{
            row: firstTile.row,
            col: firstTile.col
          }, {
            row: secondTile.row,
            col: secondTile.col
          }];
          var neighborOffsets = [{
            row: -1,
            col: 0
          }, {
            row: 1,
            col: 0
          }, {
            row: 0,
            col: -1
          }, {
            row: 0,
            col: 1
          }];
          var brokenTiles = [];
          for (var _i13 = 0, _removedCoords2 = removedCoords; _i13 < _removedCoords2.length; _i13++) {
            var coord = _removedCoords2[_i13];
            for (var _iterator41 = _createForOfIteratorHelperLoose(neighborOffsets), _step41; !(_step41 = _iterator41()).done;) {
              var offset = _step41.value;
              var tile = this.findTileByGrid(coord.row + offset.row, coord.col + offset.col);
              if (tile && !tile.removed && this.frozenTileNodes.has(tile.node) && brokenTiles.indexOf(tile) === -1) {
                brokenTiles.push(tile);
              }
            }
          }
          return brokenTiles;
        };
        _proto.playFrozenBreakTiles = function playFrozenBreakTiles(brokenTiles) {
          if (brokenTiles.length === 0) {
            return;
          }
          this.playSfx(this.iceBreakSfxName, this.sfxVolume * 1.2, ['冰块']);
          for (var _iterator42 = _createForOfIteratorHelperLoose(brokenTiles), _step42; !(_step42 = _iterator42()).done;) {
            var tile = _step42.value;
            if (tile.removed) {
              continue;
            }
            this.frozenTileNodes["delete"](tile.node);
            this.playIceBreakAnimation(tile);
            this.updateFrozenTileVisual(tile);
            Tween.stopAllByTarget(tile.node);
            tile.node.setScale(new Vec3(0.92, 0.92, 1));
            tween(tile.node).to(0.12, {
              scale: new Vec3(1.08, 1.08, 1)
            }, {
              easing: 'quadOut'
            }).to(0.1, {
              scale: Vec3.ONE
            }, {
              easing: 'quadInOut'
            }).start();
          }
        };
        _proto.playIceBreakAnimation = function playIceBreakAnimation(tile) {
          var _tileTransform$conten3, _tileTransform$conten4;
          if (!this.iceBreakClip && !this.iceBlockPrefab) {
            return;
          }
          var parent = this.node;
          var effect = new Node("IceBreakEffect_" + Date.now());
          parent.addChild(effect);
          var transform = effect.addComponent(UITransform);
          var tileTransform = tile.node.getComponent(UITransform);
          transform.setContentSize((_tileTransform$conten3 = tileTransform == null ? void 0 : tileTransform.contentSize.width) != null ? _tileTransform$conten3 : this.tileWidth, (_tileTransform$conten4 = tileTransform == null ? void 0 : tileTransform.contentSize.height) != null ? _tileTransform$conten4 : this.tileHeight);
          effect.setPosition(tile.node.position.clone());
          effect.setScale(tile.node.scale.clone());
          effect.setSiblingIndex(Math.min(parent.children.length - 1, tile.node.getSiblingIndex() + 1));
          if (this.iceBlockPrefab) {
            var _iceNode$getComponent3;
            var iceEffect = instantiate(this.iceBlockPrefab);
            effect.addChild(iceEffect);
            iceEffect.setPosition(Vec3.ZERO);
            iceEffect.setScale(Vec3.ONE);
            var iceNode = this.prepareIceOverlayInstance(iceEffect, tile);
            var animation = (_iceNode$getComponent3 = iceNode.getComponent(Animation)) != null ? _iceNode$getComponent3 : iceNode.addComponent(Animation);
            if (this.iceBreakClip) {
              animation.createState(this.iceBreakClip, 'ice');
              animation.play('ice');
            } else {
              animation.play();
            }
          } else {
            var sprite = effect.addComponent(Sprite);
            sprite.sizeMode = Sprite.SizeMode.CUSTOM;
            var _animation = effect.addComponent(Animation);
            _animation.createState(this.iceBreakClip, 'ice');
            _animation.play('ice');
          }
          this.scheduleOnce(function () {
            return effect.isValid && effect.destroy();
          }, 0.42);
        };
        _proto.applyUpwardGravityAfterClear = function applyUpwardGravityAfterClear(onComplete) {
          var _this46 = this,
            _this$lineGraphics3;
          var nextGrid = Array.from({
            length: this.rows
          }, function () {
            return Array(_this46.columns).fill(null);
          });
          var moves = [];
          (_this$lineGraphics3 = this.lineGraphics) == null || _this$lineGraphics3.clear();
          var _loop2 = function _loop2(col) {
            var columnTiles = _this46.tiles.filter(function (tile) {
              return !tile.removed && tile.col === col;
            }).sort(function (a, b) {
              return a.row - b.row;
            });
            for (var index = 0; index < columnTiles.length; index++) {
              var tile = columnTiles[index];
              var toRow = index;
              var toCol = col;
              nextGrid[toRow][toCol] = tile;
              if (tile.row !== toRow || tile.col !== toCol) {
                moves.push({
                  tile: tile,
                  toRow: toRow,
                  toCol: toCol,
                  position: _this46.gridCoordToBoardPosition({
                    row: toRow + 1,
                    col: toCol + 1
                  })
                });
              }
              tile.row = toRow;
              tile.col = toCol;
            }
          };
          for (var col = 0; col < this.columns; col++) {
            _loop2(col);
          }
          this.grid = nextGrid;
          if (moves.length === 0) {
            onComplete();
            return;
          }
          this.playSfx('碰撞', this.sfxVolume * 2, ['collision']);
          this.triggerVibration(38);
          var completed = 0;
          for (var _i14 = 0, _moves3 = moves; _i14 < _moves3.length; _i14++) {
            var move = _moves3[_i14];
            Tween.stopAllByTarget(move.tile.node);
            move.tile.node.setScale(Vec3.ONE);
            tween(move.tile.node).to(0.24, {
              position: move.position
            }, {
              easing: 'quadOut'
            }).call(function () {
              completed++;
              if (completed === moves.length) {
                _this46.syncTileRenderOrder();
                _this46.updateSpotlightState();
                onComplete();
              }
            }).start();
          }
        };
        _proto.applyDownwardGravityAfterClear = function applyDownwardGravityAfterClear(onComplete) {
          var _this47 = this,
            _this$lineGraphics4;
          var nextGrid = Array.from({
            length: this.rows
          }, function () {
            return Array(_this47.columns).fill(null);
          });
          var moves = [];
          (_this$lineGraphics4 = this.lineGraphics) == null || _this$lineGraphics4.clear();
          var _loop3 = function _loop3(col) {
            var columnTiles = _this47.tiles.filter(function (tile) {
              return !tile.removed && tile.col === col;
            }).sort(function (a, b) {
              return b.row - a.row;
            });
            for (var index = 0; index < columnTiles.length; index++) {
              var tile = columnTiles[index];
              var toRow = _this47.rows - 1 - index;
              var toCol = col;
              nextGrid[toRow][toCol] = tile;
              if (tile.row !== toRow || tile.col !== toCol) {
                moves.push({
                  tile: tile,
                  toRow: toRow,
                  toCol: toCol,
                  position: _this47.gridCoordToBoardPosition({
                    row: toRow + 1,
                    col: toCol + 1
                  })
                });
              }
              tile.row = toRow;
              tile.col = toCol;
            }
          };
          for (var col = 0; col < this.columns; col++) {
            _loop3(col);
          }
          this.playQueuedBoardMoves(nextGrid, moves, onComplete);
        };
        _proto.applyBoardMotionAfterClear = function applyBoardMotionAfterClear(onComplete) {
          var mode = this.getBoardMotionModeForCurrentLevel();
          if (this.isObstacleLevel()) {
            this.applyObstacleSplitRowsMotionAfterClear(onComplete);
            return;
          }
          switch (mode) {
            case 'up':
              this.applyUpwardGravityAfterClear(onComplete);
              return;
            case 'down':
              this.applyDownwardGravityAfterClear(onComplete);
              return;
            case 'right':
              this.applyRightwardMotionAfterClear(onComplete);
              return;
            case 'splitVertical':
              this.applyHorizontalBoardMotionAfterClear(false, onComplete);
              return;
            case 'gatherVertical':
              this.applyHorizontalBoardMotionAfterClear(true, onComplete);
              return;
            case 'splitHorizontal':
              this.applyVerticalBoardMotionAfterClear(false, onComplete);
              return;
            case 'gatherHorizontal':
              this.applyVerticalBoardMotionAfterClear(true, onComplete);
              return;
            default:
              onComplete();
          }
        };
        _proto.applyRightwardMotionAfterClear = function applyRightwardMotionAfterClear(onComplete) {
          var _this48 = this,
            _this$lineGraphics5;
          var nextGrid = Array.from({
            length: this.rows
          }, function () {
            return Array(_this48.columns).fill(null);
          });
          var moves = [];
          (_this$lineGraphics5 = this.lineGraphics) == null || _this$lineGraphics5.clear();
          var _loop4 = function _loop4(row) {
            var rowTiles = _this48.tiles.filter(function (tile) {
              return !tile.removed && tile.row === row;
            }).sort(function (a, b) {
              return b.col - a.col;
            });
            for (var index = 0; index < rowTiles.length; index++) {
              var tile = rowTiles[index];
              var toCol = _this48.columns - 1 - index;
              _this48.queueBoardMove(tile, row, toCol, nextGrid, moves);
            }
          };
          for (var row = 0; row < this.rows; row++) {
            _loop4(row);
          }
          this.playQueuedBoardMoves(nextGrid, moves, onComplete);
        };
        _proto.getBoardMotionModeForCurrentLevel = function getBoardMotionModeForCurrentLevel() {
          if (this.levelId === 6) {
            return 'up';
          }
          if (this.levelId === 11) {
            return 'down';
          }
          if (this.levelId >= 7) {
            return this.resolveBoardMotionModeForLevel(this.levelId);
          }
          return 'none';
        };
        _proto.applyHorizontalBoardMotionAfterClear = function applyHorizontalBoardMotionAfterClear(gatherToCenter, onComplete) {
          var _this49 = this,
            _this$lineGraphics6;
          var nextGrid = Array.from({
            length: this.rows
          }, function () {
            return Array(_this49.columns).fill(null);
          });
          var moves = [];
          var leftEnd = Math.floor(this.columns / 2) - 1;
          var rightStart = Math.floor(this.columns / 2);
          (_this$lineGraphics6 = this.lineGraphics) == null || _this$lineGraphics6.clear();
          var _loop5 = function _loop5(row) {
            var leftTiles = _this49.tiles.filter(function (tile) {
              return !tile.removed && tile.row === row && tile.col <= leftEnd;
            }).sort(function (a, b) {
              return a.col - b.col;
            });
            var rightTiles = _this49.tiles.filter(function (tile) {
              return !tile.removed && tile.row === row && tile.col >= rightStart;
            }).sort(function (a, b) {
              return a.col - b.col;
            });
            if (gatherToCenter) {
              for (var index = 0; index < leftTiles.length; index++) {
                _this49.queueBoardMove(leftTiles[leftTiles.length - 1 - index], row, leftEnd - index, nextGrid, moves);
              }
              for (var _index2 = 0; _index2 < rightTiles.length; _index2++) {
                _this49.queueBoardMove(rightTiles[_index2], row, rightStart + _index2, nextGrid, moves);
              }
            } else {
              for (var _index3 = 0; _index3 < leftTiles.length; _index3++) {
                _this49.queueBoardMove(leftTiles[_index3], row, _index3, nextGrid, moves);
              }
              for (var _index4 = 0; _index4 < rightTiles.length; _index4++) {
                _this49.queueBoardMove(rightTiles[rightTiles.length - 1 - _index4], row, _this49.columns - 1 - _index4, nextGrid, moves);
              }
            }
          };
          for (var row = 0; row < this.rows; row++) {
            _loop5(row);
          }
          this.playQueuedBoardMoves(nextGrid, moves, onComplete);
        };
        _proto.applyVerticalBoardMotionAfterClear = function applyVerticalBoardMotionAfterClear(gatherToCenter, onComplete) {
          var _this50 = this,
            _this$lineGraphics7;
          var nextGrid = Array.from({
            length: this.rows
          }, function () {
            return Array(_this50.columns).fill(null);
          });
          var moves = [];
          var topEnd = Math.floor(this.rows / 2) - 1;
          var bottomStart = Math.floor(this.rows / 2);
          (_this$lineGraphics7 = this.lineGraphics) == null || _this$lineGraphics7.clear();
          var _loop6 = function _loop6(col) {
            var topTiles = _this50.tiles.filter(function (tile) {
              return !tile.removed && tile.col === col && tile.row <= topEnd;
            }).sort(function (a, b) {
              return a.row - b.row;
            });
            var bottomTiles = _this50.tiles.filter(function (tile) {
              return !tile.removed && tile.col === col && tile.row >= bottomStart;
            }).sort(function (a, b) {
              return a.row - b.row;
            });
            if (gatherToCenter) {
              for (var index = 0; index < topTiles.length; index++) {
                _this50.queueBoardMove(topTiles[topTiles.length - 1 - index], topEnd - index, col, nextGrid, moves);
              }
              for (var _index5 = 0; _index5 < bottomTiles.length; _index5++) {
                _this50.queueBoardMove(bottomTiles[_index5], bottomStart + _index5, col, nextGrid, moves);
              }
            } else {
              for (var _index6 = 0; _index6 < topTiles.length; _index6++) {
                _this50.queueBoardMove(topTiles[_index6], _index6, col, nextGrid, moves);
              }
              for (var _index7 = 0; _index7 < bottomTiles.length; _index7++) {
                _this50.queueBoardMove(bottomTiles[bottomTiles.length - 1 - _index7], _this50.rows - 1 - _index7, col, nextGrid, moves);
              }
            }
          };
          for (var col = 0; col < this.columns; col++) {
            _loop6(col);
          }
          this.playQueuedBoardMoves(nextGrid, moves, onComplete);
        };
        _proto.applyObstacleSplitRowsMotionAfterClear = function applyObstacleSplitRowsMotionAfterClear(onComplete) {
          var _this51 = this,
            _this$lineGraphics8;
          var nextGrid = Array.from({
            length: this.rows
          }, function () {
            return Array(_this51.columns).fill(null);
          });
          var moves = [];
          var fixedTopRow = Math.floor(this.rows / 2) - 1;
          var fixedBottomRow = Math.floor(this.rows / 2);
          (_this$lineGraphics8 = this.lineGraphics) == null || _this$lineGraphics8.clear();
          var _loop7 = function _loop7(col) {
            var topTiles = _this51.tiles.filter(function (tile) {
              return !tile.removed && tile.col === col && tile.row < fixedTopRow;
            }).sort(function (a, b) {
              return a.row - b.row;
            });
            var fixedTiles = _this51.tiles.filter(function (tile) {
              return !tile.removed && tile.col === col && tile.row >= fixedTopRow && tile.row <= fixedBottomRow;
            }).sort(function (a, b) {
              return a.row - b.row;
            });
            var bottomTiles = _this51.tiles.filter(function (tile) {
              return !tile.removed && tile.col === col && tile.row > fixedBottomRow;
            }).sort(function (a, b) {
              return b.row - a.row;
            });
            for (var index = 0; index < topTiles.length; index++) {
              _this51.queueBoardMove(topTiles[index], index, col, nextGrid, moves);
            }
            for (var _iterator43 = _createForOfIteratorHelperLoose(fixedTiles), _step43; !(_step43 = _iterator43()).done;) {
              var tile = _step43.value;
              _this51.queueBoardMove(tile, tile.row, tile.col, nextGrid, moves);
            }
            for (var _index8 = 0; _index8 < bottomTiles.length; _index8++) {
              _this51.queueBoardMove(bottomTiles[_index8], _this51.rows - 1 - _index8, col, nextGrid, moves);
            }
          };
          for (var col = 0; col < this.columns; col++) {
            _loop7(col);
          }
          this.playQueuedBoardMoves(nextGrid, moves, onComplete);
        };
        _proto.queueBoardMove = function queueBoardMove(tile, toRow, toCol, nextGrid, moves) {
          nextGrid[toRow][toCol] = tile;
          if (tile.row !== toRow || tile.col !== toCol) {
            moves.push({
              tile: tile,
              toRow: toRow,
              toCol: toCol,
              position: this.gridCoordToBoardPosition({
                row: toRow + 1,
                col: toCol + 1
              })
            });
          }
          tile.row = toRow;
          tile.col = toCol;
        };
        _proto.playQueuedBoardMoves = function playQueuedBoardMoves(nextGrid, moves, onComplete) {
          var _this52 = this;
          this.grid = nextGrid;
          if (moves.length === 0) {
            onComplete();
            return;
          }
          this.playSfx('碰撞', this.sfxVolume * 2, ['collision']);
          this.triggerVibration(38);
          var completed = 0;
          for (var _iterator44 = _createForOfIteratorHelperLoose(moves), _step44; !(_step44 = _iterator44()).done;) {
            var move = _step44.value;
            Tween.stopAllByTarget(move.tile.node);
            move.tile.node.setScale(Vec3.ONE);
            tween(move.tile.node).to(0.24, {
              position: move.position
            }, {
              easing: 'quadOut'
            }).call(function () {
              completed++;
              if (completed === moves.length) {
                _this52.syncTileRenderOrder();
                _this52.updateSpotlightState();
                onComplete();
              }
            }).start();
          }
        };
        _proto.refreshPersistentHintAfterBoardMotion = function refreshPersistentHintAfterBoardMotion() {
          if (!this.activeHintMatch) {
            return;
          }
          var first = this.activeHintMatch.first;
          var second = this.activeHintMatch.second;
          if (first.removed || second.removed) {
            this.stopPersistentHint(true);
            return;
          }
          var path = this.findPath(first, second);
          if (!path) {
            this.stopPersistentHint(true);
            return;
          }
          this.activeHintMatch = {
            first: first,
            second: second,
            path: path
          };
          this.startPersistentHint(this.activeHintMatch);
        };
        _proto.hideTile = function hideTile(tile) {
          tile.removed = true;
          tile.node.off(Node.EventType.TOUCH_END);
          this.clearDarkMaskOverlay(tile);
          this.clearIceOverlay(tile);
          this.clearObstacleOverlay(tile);
          this.setTileOpacity(tile, 0);
          tile.node.setScale(Vec3.ONE);
        };
        _proto.playIconScale = function playIconScale(tile, multiplier) {
          var target = tile.sprite.node;
          Tween.stopAllByTarget(target);
          tween(target).to(0.08, {
            scale: new Vec3(tile.iconBaseScale.x * multiplier, tile.iconBaseScale.y * multiplier, tile.iconBaseScale.z)
          }).start();
        };
        _proto.playSameTypeShake = function playSameTypeShake(typeId, sourceIsDarkMask) {
          if (sourceIsDarkMask === void 0) {
            sourceIsDarkMask = false;
          }
          for (var _iterator45 = _createForOfIteratorHelperLoose(this.tiles), _step45; !(_step45 = _iterator45()).done;) {
            var tile = _step45.value;
            if (tile.removed || tile.typeId !== typeId || !this.isTilePlayableForMatch(tile)) {
              continue;
            }
            if (this.isDarkMaskTile(tile) !== sourceIsDarkMask) {
              continue;
            }
            this.playSingleTileShake(tile);
          }
        };
        _proto.playSingleTileShake = function playSingleTileShake(tile) {
          var target = tile.node;
          Tween.stopAllByTarget(target);
          var center = target.position.clone();
          target.setScale(Vec3.ONE);
          target.setPosition(center);
          target.angle = 0;
          tween(target).to(0.09, {
            angle: 9,
            scale: new Vec3(1.025, 1.025, 1)
          }).to(0.09, {
            angle: -9,
            scale: new Vec3(1.025, 1.025, 1)
          }).to(0.08, {
            angle: 7,
            scale: new Vec3(1.018, 1.018, 1)
          }).to(0.08, {
            angle: -7,
            scale: new Vec3(1.018, 1.018, 1)
          }).to(0.08, {
            angle: 4,
            scale: new Vec3(1.01, 1.01, 1)
          }).to(0.08, {
            angle: -4,
            scale: new Vec3(1.01, 1.01, 1)
          }).to(0.09, {
            position: center,
            angle: 0,
            scale: Vec3.ONE
          }).start();
        };
        _proto.applySelectedTileBackground = function applySelectedTileBackground(tile) {
          if (!tile.bgSprite || this.isFogMaskedLevel() && tile.bgSprite.spriteFrame === this.level2BackSpriteFrame) {
            return;
          }
          tile.bgSprite.color = this.selectedBgColor;
        };
        _proto.restoreTileBackground = function restoreTileBackground(tile) {
          if (!tile.bgSprite) {
            return;
          }
          if (this.isFogMaskedLevel() && tile.bgBaseSpriteFrame && tile.bgSprite.spriteFrame !== tile.bgBaseSpriteFrame && tile.bgSprite.spriteFrame === this.level2BackSpriteFrame) {
            return;
          }
          tile.bgSprite.color = this.normalColor;
        };
        _proto.drawLinkLine = function drawLinkLine(path) {
          var graphics = this.getLineGraphics();
          graphics.clear();
          graphics.lineCap = Graphics.LineCap.ROUND;
          graphics.lineJoin = Graphics.LineJoin.ROUND;
          this.strokeWavyLinkPath(graphics, path, 20, new Color(255, 184, 20, 48), 10, 0);
          this.strokeWavyLinkPath(graphics, path, 11, new Color(255, 219, 46, 190), 8, Math.PI * 0.5);
          this.strokeWavyLinkPath(graphics, path, 4, new Color(255, 255, 210, 255), 5, Math.PI);
        };
        _proto.strokeLinkPath = function strokeLinkPath(graphics, path, width, color) {
          graphics.lineWidth = width;
          graphics.strokeColor = color;
          for (var index = 0; index < path.length; index++) {
            var point = this.gridCoordToBoardPosition(path[index]);
            if (index === 0) {
              graphics.moveTo(point.x, point.y);
            } else {
              graphics.lineTo(point.x, point.y);
            }
          }
          graphics.stroke();
        };
        _proto.strokeWavyLinkPath = function strokeWavyLinkPath(graphics, path, width, color, amplitude, phase) {
          var _this53 = this;
          var points = path.map(function (coord) {
            return _this53.gridCoordToBoardPosition(coord);
          });
          if (points.length < 2) {
            return;
          }
          graphics.lineWidth = width;
          graphics.strokeColor = color;
          var started = false;
          var distanceOffset = 0;
          var waveLength = 34;
          var sampleStep = 12;
          for (var index = 0; index < points.length - 1; index++) {
            var start = points[index];
            var end = points[index + 1];
            var dx = end.x - start.x;
            var dy = end.y - start.y;
            var length = Math.max(1, Math.hypot(dx, dy));
            var nx = -dy / length;
            var ny = dx / length;
            var samples = Math.max(2, Math.ceil(length / sampleStep));
            for (var sample = 0; sample <= samples; sample++) {
              if (index > 0 && sample === 0) {
                continue;
              }
              var t = sample / samples;
              var distance = distanceOffset + length * t;
              var wave = Math.sin(distance / waveLength * Math.PI * 2 + phase) * amplitude;
              var x = start.x + dx * t + nx * wave;
              var y = start.y + dy * t + ny * wave;
              if (!started) {
                graphics.moveTo(x, y);
                started = true;
              } else {
                graphics.lineTo(x, y);
              }
            }
            distanceOffset += length;
          }
          graphics.stroke();
        };
        _proto.clearLinkLine = function clearLinkLine() {
          var _this$lineGraphics9;
          (_this$lineGraphics9 = this.lineGraphics) == null || _this$lineGraphics9.clear();
          if (this.activeHintMatch && !this.activeHintMatch.first.removed && !this.activeHintMatch.second.removed) {
            this.drawLinkLine(this.activeHintMatch.path);
          }
        };
        _proto.getLineGraphics = function getLineGraphics() {
          var _this$lineLayer4, _this$lineGraphics10, _this$node$parent5, _boardTransform$ancho, _boardTransform$ancho2, _boardTransform$conte, _boardTransform$conte2;
          if ((_this$lineLayer4 = this.lineLayer) != null && _this$lineLayer4.isValid && (_this$lineGraphics10 = this.lineGraphics) != null && _this$lineGraphics10.isValid) {
            this.syncLineLayerTransform();
            this.syncLevel1OverlayLayout();
            return this.lineGraphics;
          }
          var parent = (_this$node$parent5 = this.node.parent) != null ? _this$node$parent5 : this.node;
          this.lineLayer = new Node('LineLayer');
          parent.addChild(this.lineLayer);
          this.lineLayer.setSiblingIndex(this.node.getSiblingIndex() + 1);
          var boardTransform = this.node.getComponent(UITransform);
          var transform = this.lineLayer.addComponent(UITransform);
          transform.setAnchorPoint((_boardTransform$ancho = boardTransform == null ? void 0 : boardTransform.anchorPoint.x) != null ? _boardTransform$ancho : 0.5, (_boardTransform$ancho2 = boardTransform == null ? void 0 : boardTransform.anchorPoint.y) != null ? _boardTransform$ancho2 : 0.5);
          transform.setContentSize(((_boardTransform$conte = boardTransform == null ? void 0 : boardTransform.contentSize.width) != null ? _boardTransform$conte : this.columns * this.tileWidth) + this.tileWidth * 2, ((_boardTransform$conte2 = boardTransform == null ? void 0 : boardTransform.contentSize.height) != null ? _boardTransform$conte2 : this.rows * this.tileHeight) + this.tileHeight * 2);
          this.lineGraphics = this.lineLayer.addComponent(Graphics);
          this.syncLineLayerTransform();
          this.syncLevel1OverlayLayout();
          return this.lineGraphics;
        };
        _proto.syncLineLayerTransform = function syncLineLayerTransform() {
          if (!this.lineLayer) {
            return;
          }
          var boardTransform = this.node.getComponent(UITransform);
          var transform = this.lineLayer.getComponent(UITransform);
          this.lineLayer.setPosition(this.node.position);
          this.lineLayer.setScale(this.node.scale);
          if (boardTransform && transform) {
            transform.setAnchorPoint(boardTransform.anchorPoint.x, boardTransform.anchorPoint.y);
            transform.setContentSize(boardTransform.contentSize.width + this.tileWidth * 2, boardTransform.contentSize.height + this.tileHeight * 2);
          }
        };
        _proto.gridCoordToBoardPosition = function gridCoordToBoardPosition(coord) {
          var _layout$spacingX, _layout$spacingY, _transform$contentSiz3, _transform$contentSiz4, _transform$anchorPoin, _transform$anchorPoin2, _layout$paddingLeft, _layout$paddingTop;
          if (coord.row >= 1 && coord.row <= this.rows && coord.col >= 1 && coord.col <= this.columns) {
            var _this$boardSlotPositi;
            var cached = (_this$boardSlotPositi = this.boardSlotPositions[coord.row - 1]) == null ? void 0 : _this$boardSlotPositi[coord.col - 1];
            if (cached) {
              return cached.clone();
            }
          }
          var layout = this.node.getComponent(Layout);
          var transform = this.node.getComponent(UITransform);
          var cellSize = layout == null ? void 0 : layout.cellSize;
          var cellWidth = cellSize && cellSize.width > 0 ? cellSize.width : this.tileWidth;
          var cellHeight = cellSize && cellSize.height > 0 ? cellSize.height : this.tileHeight;
          var spacingX = (_layout$spacingX = layout == null ? void 0 : layout.spacingX) != null ? _layout$spacingX : 0;
          var spacingY = (_layout$spacingY = layout == null ? void 0 : layout.spacingY) != null ? _layout$spacingY : 0;
          var stepX = cellWidth + spacingX;
          var stepY = cellHeight + spacingY;
          var width = (_transform$contentSiz3 = transform == null ? void 0 : transform.contentSize.width) != null ? _transform$contentSiz3 : this.columns * stepX;
          var height = (_transform$contentSiz4 = transform == null ? void 0 : transform.contentSize.height) != null ? _transform$contentSiz4 : this.rows * stepY;
          var anchorX = (_transform$anchorPoin = transform == null ? void 0 : transform.anchorPoint.x) != null ? _transform$anchorPoin : 0.5;
          var anchorY = (_transform$anchorPoin2 = transform == null ? void 0 : transform.anchorPoint.y) != null ? _transform$anchorPoin2 : 0.5;
          var paddingLeft = (_layout$paddingLeft = layout == null ? void 0 : layout.paddingLeft) != null ? _layout$paddingLeft : 0;
          var paddingTop = (_layout$paddingTop = layout == null ? void 0 : layout.paddingTop) != null ? _layout$paddingTop : 0;
          var left = -width * anchorX + paddingLeft;
          var top = height * (1 - anchorY) - paddingTop;
          return new Vec3(left + (coord.col - 0.5) * stepX, top - (coord.row - 0.5) * stepY, 0);
        };
        _proto.spawnClearParticles = function spawnClearParticles(tile) {
          var center = this.gridCoordToBoardPosition({
            row: tile.row + 1,
            col: tile.col + 1
          });
          var colors = [new Color(110, 255, 225, 230), new Color(255, 255, 255, 245), new Color(255, 224, 120, 230)];
          for (var index = 0; index < 18; index++) {
            var angle = Math.PI * 2 * index / 18 + Math.random() * 0.42;
            var speed = 86 + Math.random() * 88;
            var life = 0.36 + Math.random() * 0.22;
            this.clearParticles.push({
              position: center.clone(),
              velocity: new Vec3(Math.cos(angle) * speed, Math.sin(angle) * speed, 0),
              radius: 2.2 + Math.random() * 2.8,
              life: life,
              maxLife: life,
              color: colors[index % colors.length]
            });
          }
        };
        _proto.updateClearParticles = function updateClearParticles(deltaTime) {
          if (this.clearParticles.length === 0) {
            var _this$particleGraphic2;
            (_this$particleGraphic2 = this.particleGraphics) == null || _this$particleGraphic2.clear();
            return;
          }
          var graphics = this.getParticleGraphics();
          graphics.clear();
          for (var index = this.clearParticles.length - 1; index >= 0; index--) {
            var particle = this.clearParticles[index];
            particle.life -= deltaTime;
            if (particle.life <= 0) {
              this.clearParticles.splice(index, 1);
              continue;
            }
            particle.velocity.y -= 92 * deltaTime;
            particle.position.x += particle.velocity.x * deltaTime;
            particle.position.y += particle.velocity.y * deltaTime;
            var progress = particle.life / particle.maxLife;
            graphics.fillColor = new Color(particle.color.r, particle.color.g, particle.color.b, Math.floor(particle.color.a * progress));
            graphics.circle(particle.position.x, particle.position.y, particle.radius * progress);
            graphics.fill();
          }
        };
        _proto.getParticleGraphics = function getParticleGraphics() {
          var _this$particleLayer4, _this$particleGraphic3, _this$node$parent6, _boardTransform$ancho3, _boardTransform$ancho4, _boardTransform$conte3, _boardTransform$conte4;
          if ((_this$particleLayer4 = this.particleLayer) != null && _this$particleLayer4.isValid && (_this$particleGraphic3 = this.particleGraphics) != null && _this$particleGraphic3.isValid) {
            this.syncParticleLayerTransform();
            this.syncLevel1OverlayLayout();
            return this.particleGraphics;
          }
          var parent = (_this$node$parent6 = this.node.parent) != null ? _this$node$parent6 : this.node;
          this.particleLayer = new Node('ParticleLayer');
          parent.addChild(this.particleLayer);
          this.particleLayer.setSiblingIndex(this.node.getSiblingIndex() + 2);
          var boardTransform = this.node.getComponent(UITransform);
          var transform = this.particleLayer.addComponent(UITransform);
          transform.setAnchorPoint((_boardTransform$ancho3 = boardTransform == null ? void 0 : boardTransform.anchorPoint.x) != null ? _boardTransform$ancho3 : 0.5, (_boardTransform$ancho4 = boardTransform == null ? void 0 : boardTransform.anchorPoint.y) != null ? _boardTransform$ancho4 : 0.5);
          transform.setContentSize(((_boardTransform$conte3 = boardTransform == null ? void 0 : boardTransform.contentSize.width) != null ? _boardTransform$conte3 : this.columns * this.tileWidth) + this.tileWidth * 2, ((_boardTransform$conte4 = boardTransform == null ? void 0 : boardTransform.contentSize.height) != null ? _boardTransform$conte4 : this.rows * this.tileHeight) + this.tileHeight * 2);
          this.particleGraphics = this.particleLayer.addComponent(Graphics);
          this.syncParticleLayerTransform();
          this.syncLevel1OverlayLayout();
          return this.particleGraphics;
        };
        _proto.syncParticleLayerTransform = function syncParticleLayerTransform() {
          if (!this.particleLayer) {
            return;
          }
          var boardTransform = this.node.getComponent(UITransform);
          var transform = this.particleLayer.getComponent(UITransform);
          this.particleLayer.setPosition(this.node.position);
          this.particleLayer.setScale(this.node.scale);
          if (boardTransform && transform) {
            transform.setAnchorPoint(boardTransform.anchorPoint.x, boardTransform.anchorPoint.y);
            transform.setContentSize(boardTransform.contentSize.width + this.tileWidth * 2, boardTransform.contentSize.height + this.tileHeight * 2);
          }
        };
        _proto.findPath = function findPath(from, to) {
          var start = {
            row: from.row + 1,
            col: from.col + 1
          };
          var end = {
            row: to.row + 1,
            col: to.col + 1
          };
          var maxRow = this.rows + 1;
          var maxCol = this.columns + 1;
          var directions = [{
            row: -1,
            col: 0
          }, {
            row: 1,
            col: 0
          }, {
            row: 0,
            col: -1
          }, {
            row: 0,
            col: 1
          }];
          var visited = new Map();
          var queue = [{
            coord: start,
            direction: -1,
            turns: 0,
            path: [start]
          }];
          while (queue.length > 0) {
            var current = queue.shift();
            for (var direction = 0; direction < directions.length; direction++) {
              var next = {
                row: current.coord.row + directions[direction].row,
                col: current.coord.col + directions[direction].col
              };
              var turns = current.direction === -1 || current.direction === direction ? current.turns : current.turns + 1;
              if (turns > 2 || next.row < 0 || next.row > maxRow || next.col < 0 || next.col > maxCol) {
                continue;
              }
              if (!this.canPass(next, end)) {
                continue;
              }
              var key = next.row + "," + next.col + "," + direction;
              var bestTurns = visited.get(key);
              if (bestTurns !== undefined && bestTurns <= turns) {
                continue;
              }
              var path = [].concat(current.path, [next]);
              if (next.row === end.row && next.col === end.col) {
                return path;
              }
              visited.set(key, turns);
              queue.push({
                coord: next,
                direction: direction,
                turns: turns,
                path: path
              });
            }
          }
          return null;
        };
        _proto.canPass = function canPass(coord, end) {
          if (coord.row === end.row && coord.col === end.col) {
            return true;
          }
          if (coord.row === 0 || coord.col === 0 || coord.row === this.rows + 1 || coord.col === this.columns + 1) {
            return true;
          }
          return this.grid[coord.row - 1][coord.col - 1] === null;
        };
        _proto.hasAnyAvailableMatch = function hasAnyAvailableMatch() {
          var _this54 = this;
          if (this.levelId === 1 && this.clearedPairCount === 0 && this.findLevel1TutorialMatch()) {
            return true;
          }
          var activeTiles = this.tiles.filter(function (tile) {
            return _this54.isTilePlayableForMatch(tile);
          });
          for (var first = 0; first < activeTiles.length; first++) {
            for (var second = first + 1; second < activeTiles.length; second++) {
              if (activeTiles[first].typeId !== activeTiles[second].typeId) {
                continue;
              }
              if (this.findPath(activeTiles[first], activeTiles[second])) {
                return true;
              }
            }
          }
          return false;
        };
        _proto.forceCreateAvailableMatch = function forceCreateAvailableMatch() {
          var _this55 = this;
          var activeTiles = this.tiles.filter(function (tile) {
            return _this55.isTilePlayableForMatch(tile);
          });
          for (var first = 0; first < activeTiles.length; first++) {
            for (var second = first + 1; second < activeTiles.length; second++) {
              if (!this.findPath(activeTiles[first], activeTiles[second])) {
                continue;
              }
              this.applyTileType(activeTiles[second], activeTiles[first].typeId);
              return true;
            }
          }
          return false;
        };
        _proto.recoverEarlyLevelDeadlock = function recoverEarlyLevelDeadlock() {
          if (this.levelId > 3) {
            return false;
          }
          for (var attempt = 0; attempt < 8; attempt++) {
            if (this.hasAnyAvailableMatch()) {
              return true;
            }
            this.shuffleRemainingTiles();
            if (this.hasAnyAvailableMatch()) {
              return true;
            }
            if (this.forceCreateAvailableMatch()) {
              this.updateSpotlightState();
              return true;
            }
          }
          return false;
        };
        _proto.createEasierRescueTypeIds = function createEasierRescueTypeIds(sourceTypeIds) {
          var pairCount = Math.floor(sourceTypeIds.length / 2);
          if (pairCount <= 0) {
            return [].concat(sourceTypeIds);
          }
          var uniqueTypes = [].concat(new Set(sourceTypeIds));
          this.shuffle(uniqueTypes);
          var targetTypeCount = Math.max(2, Math.min(uniqueTypes.length, Math.ceil(Math.sqrt(pairCount))));
          var rescueTypes = uniqueTypes.slice(0, targetTypeCount);
          var typeIds = [];
          for (var pairIndex = 0; pairIndex < pairCount; pairIndex++) {
            var _ref14, _rescueTypes;
            var typeId = (_ref14 = (_rescueTypes = rescueTypes[pairIndex % rescueTypes.length]) != null ? _rescueTypes : sourceTypeIds[pairIndex % sourceTypeIds.length]) != null ? _ref14 : 0;
            typeIds.push(typeId, typeId);
          }
          if (sourceTypeIds.length % 2 !== 0) {
            var _ref15, _rescueTypes$;
            typeIds.push((_ref15 = (_rescueTypes$ = rescueTypes[0]) != null ? _rescueTypes$ : sourceTypeIds[0]) != null ? _ref15 : 0);
          }
          return typeIds;
        };
        _proto.arrangeTypeIdsForEasyRescue = function arrangeTypeIdsForEasyRescue(typeIds, attempt) {
          if (attempt % 3 === 0) {
            typeIds.sort(function (left, right) {
              return left - right;
            });
            return;
          }
          if (attempt % 3 === 1) {
            typeIds.sort(function (left, right) {
              return left - right;
            });
            for (var index = 0; index + 1 < typeIds.length; index += 4) {
              var _ref16 = [typeIds[index + 2], typeIds[index + 1]];
              typeIds[index + 1] = _ref16[0];
              typeIds[index + 2] = _ref16[1];
            }
            return;
          }
          this.shuffle(typeIds);
        };
        _proto.shuffle = function shuffle(items) {
          for (var index = items.length - 1; index > 0; index--) {
            var swapIndex = Math.floor(Math.random() * (index + 1));
            var _ref17 = [items[swapIndex], items[index]];
            items[index] = _ref17[0];
            items[swapIndex] = _ref17[1];
          }
        };
        _proto.resolveIconSprite = function resolveIconSprite(tileNode) {
          var _tileNode$getComponen;
          var iconNode = tileNode.getChildByName('icon');
          if (iconNode) {
            var _iconNode$getComponen;
            return (_iconNode$getComponen = iconNode.getComponent(Sprite)) != null ? _iconNode$getComponen : iconNode.addComponent(Sprite);
          }
          return (_tileNode$getComponen = tileNode.getComponent(Sprite)) != null ? _tileNode$getComponen : tileNode.addComponent(Sprite);
        };
        _proto.resolveBgSprite = function resolveBgSprite(tileNode) {
          var _tileNode$getChildByN2, _bgNode$getComponent2;
          var bgNode = (_tileNode$getChildByN2 = tileNode.getChildByName('bg')) != null ? _tileNode$getChildByN2 : tileNode.getChildByName('Bg');
          if (!bgNode) {
            return tileNode.getComponent(Sprite);
          }
          return (_bgNode$getComponent2 = bgNode.getComponent(Sprite)) != null ? _bgNode$getComponent2 : bgNode.addComponent(Sprite);
        };
        _proto.prepareIconNode = function prepareIconNode(iconNode) {
          var widget = iconNode.getComponent(Widget);
          if (widget) {
            widget.enabled = false;
          }
        };
        _proto.setTileOpacity = function setTileOpacity(tile, opacity) {
          var _tile$node$getCompone2;
          var uiOpacity = (_tile$node$getCompone2 = tile.node.getComponent(UIOpacity)) != null ? _tile$node$getCompone2 : tile.node.addComponent(UIOpacity);
          uiOpacity.opacity = opacity;
        };
        _proto.playEnterAnimation = function playEnterAnimation(onComplete) {
          var _this56 = this;
          var enteringTiles = this.tiles.filter(function (tile) {
            return !tile.removed;
          });
          if (enteringTiles.length === 0) {
            this.updateLevel1Presentation();
            onComplete();
            return;
          }
          var stagger = 0.018;
          var duration = 0.16;
          var completedCount = 0;
          this.playSfx(this.enterSfxName, 0.28);
          for (var _iterator46 = _createForOfIteratorHelperLoose(this.tiles), _step46; !(_step46 = _iterator46()).done;) {
            var _tile4 = _step46.value;
            if (_tile4.removed) {
              this.setTileOpacity(_tile4, 0);
            }
          }
          for (var index = 0; index < enteringTiles.length; index++) {
            var _tile$node$getCompone3;
            var tile = enteringTiles[index];
            var finalPosition = tile.node.position.clone();
            var startPosition = new Vec3(finalPosition.x - 26, finalPosition.y + 8, finalPosition.z);
            var delay = index * stagger;
            var opacity = (_tile$node$getCompone3 = tile.node.getComponent(UIOpacity)) != null ? _tile$node$getCompone3 : tile.node.addComponent(UIOpacity);
            Tween.stopAllByTarget(tile.node);
            opacity.opacity = 0;
            tile.node.setPosition(startPosition);
            tile.node.setScale(new Vec3(0.82, 0.82, 1));
            tween(tile.node).delay(delay).parallel(tween(tile.node).to(duration, {
              position: finalPosition,
              scale: Vec3.ONE
            }), tween(opacity).to(duration, {
              opacity: 255
            })).call(function () {
              completedCount++;
              if (completedCount === enteringTiles.length) {
                _this56.playAllIconsBounce(function () {
                  _this56.updateLevel1Presentation();
                  onComplete();
                });
              }
            }).start();
          }
        };
        _proto.playAllIconsBounce = function playAllIconsBounce(onComplete) {
          var activeTiles = this.tiles.filter(function (tile) {
            return !tile.removed;
          });
          if (activeTiles.length === 0) {
            onComplete();
            return;
          }
          this.playSfx(this.enterBounceSfxName, this.sfxVolume);
          var completedCount = 0;
          for (var _iterator47 = _createForOfIteratorHelperLoose(activeTiles), _step47; !(_step47 = _iterator47()).done;) {
            var tile = _step47.value;
            var target = tile.sprite.node;
            Tween.stopAllByTarget(target);
            target.setScale(tile.iconBaseScale);
            tween(target).to(0.1, {
              scale: new Vec3(tile.iconBaseScale.x * 1.14, tile.iconBaseScale.y * 1.14, tile.iconBaseScale.z)
            }).to(0.12, {
              scale: tile.iconBaseScale.clone()
            }).call(function () {
              completedCount++;
              if (completedCount === activeTiles.length) {
                onComplete();
              }
            }).start();
          }
        };
        _proto.initializeLives = function initializeLives() {
          if (this.lifeNodes.length === 0) {
            this.lifeNodes = this.findLifeNodes();
          } else {
            this.lifeNodes = [].concat(this.lifeNodes).sort(function (left, right) {
              return left.worldPosition.x - right.worldPosition.x;
            });
          }
          this.currentLives = Math.min(this.maxLives, this.lifeNodes.length > 0 ? this.lifeNodes.length : this.maxLives);
          this.updateLivesDisplay();
        };
        _proto.findLifeNodes = function findLifeNodes() {
          var livesRoot = this.findNodeByName(this.node.scene, 'Lives');
          var nodes = [];
          if (livesRoot) {
            var stack = [].concat(livesRoot.children);
            while (stack.length > 0) {
              var current = stack.pop();
              if (current.name.toLowerCase().includes('heart')) {
                nodes.push(current);
              }
              for (var _iterator48 = _createForOfIteratorHelperLoose(current.children), _step48; !(_step48 = _iterator48()).done;) {
                var child = _step48.value;
                stack.push(child);
              }
            }
          }
          if (nodes.length === 0) {
            var names = ['LivesLabel-001', 'LivesLabel-002', 'LivesLabel-003'];
            for (var _i15 = 0, _names2 = names; _i15 < _names2.length; _i15++) {
              var name = _names2[_i15];
              var node = this.findNodeByName(this.node.scene, name);
              if (node) {
                nodes.push(node);
              }
            }
          }
          return nodes.sort(function (left, right) {
            return left.worldPosition.x - right.worldPosition.x;
          });
        };
        _proto.findNodeByName = function findNodeByName(root, name) {
          if (!root) {
            return null;
          }
          if (root.name === name) {
            return root;
          }
          for (var _iterator49 = _createForOfIteratorHelperLoose(root.children), _step49; !(_step49 = _iterator49()).done;) {
            var child = _step49.value;
            var matched = this.findNodeByName(child, name);
            if (matched) {
              return matched;
            }
          }
          return null;
        };
        _proto.makeGridKey = function makeGridKey(row, col) {
          return row + "," + col;
        };
        _proto.loseLife = function loseLife() {
          if (this.currentLives <= 0) {
            return;
          }
          this.currentLives--;
          this.updateLivesDisplay();
          if (this.currentLives <= 0) {
            this.inputLocked = true;
            this.playSfx('lose', this.sfxVolume);
            this.showDiePopup();
          }
        };
        _proto.setupCoinDropsForLevel = function setupCoinDropsForLevel() {
          var _this$findNodeByName$3, _this$findNodeByName10;
          this.coinsRoot = this.findNodeByName(this.node.scene, 'Coins');
          this.coinsNumberLabel = (_this$findNodeByName$3 = (_this$findNodeByName10 = this.findNodeByName(this.coinsRoot, 'number')) == null ? void 0 : _this$findNodeByName10.getComponent(Label)) != null ? _this$findNodeByName$3 : null;
          this.coinCount = MainMenuController.getFashionCoins();
          this.levelEarnedCoins = 0;
          this.levelCoinsCommitted = false;
          this.coinDropPairIndexes.clear();
          if (this.coinsNumberLabel) {
            this.coinsNumberLabel.string = "" + this.coinCount;
          }
          var totalPairs = this.progressTotalPairs > 0 ? this.progressTotalPairs : this.resolveProgressTotalPairs();
          if (totalPairs <= 0) {
            return;
          }
          var dropCount = Math.min(totalPairs, 1 + Math.floor(Math.random() * 2));
          while (this.coinDropPairIndexes.size < dropCount) {
            this.coinDropPairIndexes.add(1 + Math.floor(Math.random() * totalPairs));
          }
        };
        _proto.tryDropCoinForPair = function tryDropCoinForPair(firstTile, secondTile) {
          var pairIndex = this.clearedPairCount + 1;
          if (!this.coinDropPairIndexes.has(pairIndex)) {
            return;
          }
          this.coinDropPairIndexes["delete"](pairIndex);
          this.spawnCoinDrop(firstTile, secondTile);
        };
        _proto.spawnCoinDrop = function spawnCoinDrop(firstTile, secondTile) {
          var _this$coinsRoot,
            _this$node$parent7,
            _this57 = this;
          if (!this.coinPrefab || !((_this$coinsRoot = this.coinsRoot) != null && _this$coinsRoot.isValid)) {
            return;
          }
          this.addLevelEarnedCoinPreview();
          var parent = (_this$node$parent7 = this.node.parent) != null ? _this$node$parent7 : this.node;
          var coin = instantiate(this.coinPrefab);
          coin.name = "CoinDrop_" + Date.now();
          parent.addChild(coin);
          var firstWorld = this.getNodeWorldPosition(firstTile.node);
          var secondWorld = this.getNodeWorldPosition(secondTile.node);
          var startWorld = new Vec3((firstWorld.x + secondWorld.x) * 0.5, (firstWorld.y + secondWorld.y) * 0.5, (firstWorld.z + secondWorld.z) * 0.5);
          var start = this.worldToLocalPosition(parent, startWorld);
          var target = this.worldToLocalPosition(parent, this.getNodeWorldPosition(this.coinsRoot));
          coin.setPosition(start);
          coin.setScale(new Vec3(0.86, 0.86, 1));
          this.playSfx(this.coinDropSfxName, this.sfxVolume, ['coin音效']);
          tween(coin).to(0.16, {
            position: new Vec3(start.x, start.y + 42, start.z),
            scale: Vec3.ONE
          }, {
            easing: 'quadOut'
          }).to(0.38, {
            position: target,
            scale: new Vec3(0.46, 0.46, 1)
          }, {
            easing: 'quadInOut'
          }).call(function () {
            coin.destroy();
            _this57.collectCoin();
          }).start();
        };
        _proto.collectCoin = function collectCoin() {
          var _this$coinsNumberLabe,
            _this58 = this;
          var nextCount = MainMenuController.getFashionCoins() + this.levelEarnedCoins;
          if ((_this$coinsNumberLabe = this.coinsNumberLabel) != null && _this$coinsNumberLabe.isValid) {
            var numberNode = this.coinsNumberLabel.node;
            Tween.stopAllByTarget(numberNode);
            numberNode.setScale(Vec3.ONE);
            tween(numberNode).to(0.08, {
              scale: new Vec3(1.22, 1.22, 1)
            }).to(0.12, {
              scale: Vec3.ONE
            }).call(function () {
              var _this58$coinsNumberLa;
              _this58.coinCount = nextCount;
              if ((_this58$coinsNumberLa = _this58.coinsNumberLabel) != null && _this58$coinsNumberLa.isValid) {
                _this58.coinsNumberLabel.string = "" + _this58.coinCount;
              }
            }).start();
          } else {
            this.coinCount = nextCount;
          }
          this.playSfx(this.coinCollectSfxName, this.sfxVolume, ['coin音效']);
        };
        _proto.addLevelEarnedCoinPreview = function addLevelEarnedCoinPreview() {
          var _this$coinsNumberLabe2;
          this.levelEarnedCoins++;
          var preview = MainMenuController.getFashionCoins() + this.levelEarnedCoins;
          if ((_this$coinsNumberLabe2 = this.coinsNumberLabel) != null && _this$coinsNumberLabe2.isValid) {
            this.coinsNumberLabel.string = "" + preview;
          }
        };
        _proto.applyMobileBoardSizing = function applyMobileBoardSizing(layout, boardTransform) {
          if (this.mobileBoardTargetWidth <= 0 || this.columns <= 0) {
            return;
          }
          var baseCellWidth = layout.cellSize.width > 0 ? layout.cellSize.width : this.tileWidth;
          var baseCellHeight = layout.cellSize.height > 0 ? layout.cellSize.height : this.tileHeight;
          var targetCellWidth = Math.min(Math.max(baseCellWidth, this.mobileBoardTargetWidth / this.columns), Math.max(baseCellWidth, this.mobileBoardMaxCellWidth));
          var targetCellHeight = Math.max(baseCellHeight, this.tileHeight);
          var targetWidth = this.columns * targetCellWidth + Math.max(0, this.columns - 1) * layout.spacingX;
          var maxHeight = this.mobileBoardMaxHeight > 0 ? this.mobileBoardMaxHeight : boardTransform.contentSize.height;
          var targetSpacingY = this.rows > 1 ? Math.min(layout.spacingY, (maxHeight - this.rows * targetCellHeight) / (this.rows - 1)) : layout.spacingY;
          var targetHeight = this.rows * targetCellHeight + Math.max(0, this.rows - 1) * targetSpacingY;
          layout.cellSize = new Size(targetCellWidth, targetCellHeight);
          layout.spacingY = targetSpacingY;
          this.tileWidth = targetCellWidth;
          this.tileHeight = targetCellHeight;
          boardTransform.setContentSize(Math.max(boardTransform.contentSize.width, targetWidth), Math.max(boardTransform.contentSize.height, targetHeight));
        };
        _proto.commitLevelCoins = function commitLevelCoins() {
          var _this$coinsNumberLabe3;
          if (this.levelCoinsCommitted || this.levelEarnedCoins <= 0) {
            return;
          }
          this.coinCount = MainMenuController.addFashionCoins(this.levelEarnedCoins);
          this.levelEarnedCoins = 0;
          this.levelCoinsCommitted = true;
          if ((_this$coinsNumberLabe3 = this.coinsNumberLabel) != null && _this$coinsNumberLabe3.isValid) {
            this.coinsNumberLabel.string = "" + this.coinCount;
          }
        };
        _proto.primeCoinsDisplay = function primeCoinsDisplay() {
          var _this$findNodeByName$4, _this$findNodeByName11;
          var coinsRoot = this.findNodeByName(this.node.scene, 'Coins');
          var numberLabel = (_this$findNodeByName$4 = (_this$findNodeByName11 = this.findNodeByName(coinsRoot, 'number')) == null ? void 0 : _this$findNodeByName11.getComponent(Label)) != null ? _this$findNodeByName$4 : null;
          if (!numberLabel) {
            return;
          }
          numberLabel.string = "" + MainMenuController.getFashionCoins();
        };
        _proto.playBlockClearAnimation = function playBlockClearAnimation(tile) {
          var _this$node$parent8, _effect$getComponent;
          if (!this.blockClearPrefab) {
            return;
          }
          var parent = (_this$node$parent8 = this.node.parent) != null ? _this$node$parent8 : this.node;
          var effect = instantiate(this.blockClearPrefab);
          effect.name = "BlockClearEffect_" + Date.now();
          parent.addChild(effect);
          effect.setPosition(this.worldToLocalPosition(parent, this.getNodeWorldPosition(tile.node)));
          var animation = (_effect$getComponent = effect.getComponent(Animation)) != null ? _effect$getComponent : effect.getComponentInChildren(Animation);
          var fallbackDestroyDelay = 0.24;
          if (animation) {
            var _ref18, _ref19, _clearClip$name, _animation$defaultCli, _animation$clips$;
            var clearClip = animation.clips.find(function (clip) {
              return !!clip && clip.name === 'clear';
            });
            var stateName = (_ref18 = (_ref19 = (_clearClip$name = clearClip == null ? void 0 : clearClip.name) != null ? _clearClip$name : (_animation$defaultCli = animation.defaultClip) == null ? void 0 : _animation$defaultCli.name) != null ? _ref19 : (_animation$clips$ = animation.clips[0]) == null ? void 0 : _animation$clips$.name) != null ? _ref18 : '';
            if (stateName) {
              var _ref20, _state$duration2, _state$speed2;
              var state = animation.getState(stateName);
              fallbackDestroyDelay = Math.max(0.05, ((_ref20 = (_state$duration2 = state == null ? void 0 : state.duration) != null ? _state$duration2 : clearClip == null ? void 0 : clearClip.duration) != null ? _ref20 : 0.24) / Math.max(0.01, (_state$speed2 = state == null ? void 0 : state.speed) != null ? _state$speed2 : 1));
              animation.once(Animation.EventType.FINISHED, function () {
                if (effect.isValid) {
                  effect.destroy();
                }
              }, this);
              animation.play(stateName);
            } else {
              animation.play();
            }
          }
          this.scheduleOnce(function () {
            return effect.isValid && effect.destroy();
          }, fallbackDestroyDelay + 0.03);
        };
        _proto.getNodeWorldPosition = function getNodeWorldPosition(node) {
          var worldPosition = new Vec3();
          node.getWorldPosition(worldPosition);
          return worldPosition;
        };
        _proto.worldToLocalPosition = function worldToLocalPosition(parent, worldPosition) {
          var transform = parent.getComponent(UITransform);
          if (!transform) {
            return worldPosition;
          }
          return transform.convertToNodeSpaceAR(worldPosition);
        };
        _proto.updateLivesDisplay = function updateLivesDisplay() {
          for (var index = 0; index < this.lifeNodes.length; index++) {
            this.lifeNodes[index].active = index < this.currentLives;
          }
        };
        _proto.ensureAudioSource = function ensureAudioSource() {
          if (!this.audioSource) {
            var _this$node$getCompone;
            this.audioSource = (_this$node$getCompone = this.node.getComponent(AudioSource)) != null ? _this$node$getCompone : this.node.addComponent(AudioSource);
          }
          return this.audioSource;
        };
        _proto.ensureSfxAudioSource = function ensureSfxAudioSource() {
          if (!this.sfxAudioSource) {
            var _this$findNodeByName12, _sfxNode$getComponent;
            var sfxNode = (_this$findNodeByName12 = this.findNodeByName(this.node.scene, 'SfxAudioSource')) != null ? _this$findNodeByName12 : new Node('SfxAudioSource');
            if (!sfxNode.parent) {
              this.node.addChild(sfxNode);
            }
            this.sfxAudioSource = (_sfxNode$getComponent = sfxNode.getComponent(AudioSource)) != null ? _sfxNode$getComponent : sfxNode.addComponent(AudioSource);
            this.sfxAudioSource.loop = false;
            this.sfxAudioSource.volume = 1;
          }
          return this.sfxAudioSource;
        };
        _proto.ensureConveyorAudioSource = function ensureConveyorAudioSource() {
          if (!this.conveyorAudioSource) {
            var _this$findNodeByName13, _sourceNode$getCompon;
            var sourceNode = (_this$findNodeByName13 = this.findNodeByName(this.node.scene, 'ConveyorAudioSource')) != null ? _this$findNodeByName13 : new Node('ConveyorAudioSource');
            if (!sourceNode.parent) {
              this.node.addChild(sourceNode);
            }
            this.conveyorAudioSource = (_sourceNode$getCompon = sourceNode.getComponent(AudioSource)) != null ? _sourceNode$getCompon : sourceNode.addComponent(AudioSource);
            this.conveyorAudioSource.loop = true;
            this.conveyorAudioSource.volume = 1;
          }
          return this.conveyorAudioSource;
        };
        _proto.ensureLinkAudioSource = function ensureLinkAudioSource() {
          if (!this.linkAudioSource) {
            var _this$findNodeByName14, _sourceNode$getCompon2;
            var sourceNode = (_this$findNodeByName14 = this.findNodeByName(this.node.scene, 'LinkAudioSource')) != null ? _this$findNodeByName14 : new Node('LinkAudioSource');
            if (!sourceNode.parent) {
              this.node.addChild(sourceNode);
            }
            this.linkAudioSource = (_sourceNode$getCompon2 = sourceNode.getComponent(AudioSource)) != null ? _sourceNode$getCompon2 : sourceNode.addComponent(AudioSource);
            this.linkAudioSource.loop = false;
            this.linkAudioSource.volume = 1;
          }
          return this.linkAudioSource;
        };
        _proto.playBgm = function playBgm() {
          MainMenuController.playSharedBgm(this.musicPath, 'bgm2', this.bgmVolume, this.bgmEnabled);
        };
        _proto.playRandomWrongSfx = function playRandomWrongSfx() {
          var name = this.wrongSfxNames[Math.floor(Math.random() * this.wrongSfxNames.length)];
          var fallback = name === 'wrong' ? ['wrong'] : ['shout', 'wrong'];
          this.playSfx(name, this.sfxVolume, fallback);
        };
        _proto.playLinkSfx = function playLinkSfx() {
          var _this59 = this;
          if (!this.sfxEnabled) {
            return;
          }
          this.unlockWebAudioFromGesture();
          this.loadSfxClip(this.linkSfxName, function (clip) {
            var boosted = Math.min(_this59.getEffectiveSfxVolume(_this59.linkSfxName, _this59.sfxVolume * 2.2) * 2, _this59.maxSfxVolumeScale);
            _this59.ensureLinkAudioSource().playOneShot(clip, boosted);
          }, ['激光（3）', '激光', 'laser', 'link']);
        };
        _proto.playUiClickSfx = function playUiClickSfx() {
          this.playSfx(this.clickSfxName, this.sfxVolume * 1.2, ['点击', 'click', 'ButtonClick']);
        };
        _proto.playRemoveSfx = function playRemoveSfx(typeId) {
          var _this$cardFrames$type;
          var frameName = (_this$cardFrames$type = this.cardFrames[typeId]) == null ? void 0 : _this$cardFrames$type.name;
          if (!frameName) {
            this.playSfx(this.removeSfxFallbacks[0], this.sfxVolume, this.removeSfxFallbacks);
            return;
          }
          this.playSfx(frameName, this.getRemoveSfxVolume(frameName), this.removeSfxFallbacks);
        };
        _proto.playTileTypeSfx = function playTileTypeSfx(tile) {
          var _this$cardFrames$tile;
          var frameName = (_this$cardFrames$tile = this.cardFrames[tile.typeId]) == null ? void 0 : _this$cardFrames$tile.name;
          if (!frameName) {
            this.playSfx(this.clickSfxName, this.sfxVolume, ['点击', 'click']);
            return;
          }
          this.playSfx(frameName, this.getRemoveSfxVolume(frameName), ['点击', 'click']);
        };
        _proto.getRemoveSfxVolume = function getRemoveSfxVolume(frameName) {
          var boostedVolume = this.sfxVolume * this.removeSfxVolumeBoost;
          switch (frameName) {
            case 'car':
              return 1.2;
            case 'snow':
            case 'barrel':
            case 'box':
            case 'manhole':
            case 'branch':
            case 'rope':
            case 'pushcar':
            case 'electric pole':
            case 'tree':
              return 2.2;
            case 'stone':
            case 'water':
              return 5;
            case 'wall':
            case 'trash':
              return 1.6;
            case 'vending':
            case 'garbage':
              return 1;
            case 'banana':
            case 'ebike':
            case 'wood':
            case 'trunk':
              return 0.7;
            default:
              return boostedVolume;
          }
        };
        _proto.playSfx = function playSfx(name, volume, fallbacks) {
          var _this60 = this;
          if (volume === void 0) {
            volume = this.sfxVolume;
          }
          if (fallbacks === void 0) {
            fallbacks = [];
          }
          if (!this.sfxEnabled) {
            return;
          }
          this.unlockWebAudioFromGesture();
          this.loadSfxClip(name, function (clip) {
            var boosted = _this60.getEffectiveSfxVolume(name, volume);
            _this60.ensureSfxAudioSource().playOneShot(clip, boosted);
          }, fallbacks);
        };
        _proto.unlockWebAudioFromGesture = function unlockWebAudioFromGesture() {
          var audioContext = globalThis;
          var context = audioContext.__audioContext;
          if ((context == null ? void 0 : context.state) === 'suspended') {
            void context.resume();
          }
        };
        _proto.getEffectiveSfxVolume = function getEffectiveSfxVolume(name, volume) {
          var normalized = name.toLowerCase();
          var extraBoost = this.loudTileSfxNames.has(name) || this.loudTileSfxNames.has(normalized) ? 1.45 : 1;
          var isLaser = normalized === '激光 (3)' || normalized === '激光（3）' || normalized === '激光' || normalized === 'laser' || normalized === 'link';
          var isLoudBoostTarget = normalized === 'stone' || normalized === 'water';
          var limit = isLaser || isLoudBoostTarget ? this.maxSfxVolumeScale * 1.55 : this.maxSfxVolumeScale;
          return Math.min(volume * this.sfxVolumeBoost * extraBoost, limit);
        };
        _proto.preloadCommonSfxClips = function preloadCommonSfxClips() {
          for (var _iterator50 = _createForOfIteratorHelperLoose(this.eagerSfxNames), _step50; !(_step50 = _iterator50()).done;) {
            var name = _step50.value;
            this.loadSfxClip(name, function () {}, this.getSfxFallbacksForPreload(name));
          }
        };
        _proto.getSfxFallbacksForPreload = function getSfxFallbacksForPreload(name) {
          switch (name) {
            case '激光 (3)':
              return ['激光（3）', '激光', 'laser', 'link'];
            case '碰撞':
              return ['collision'];
            default:
              return [];
          }
        };
        _proto.loadAudioSettings = function loadAudioSettings() {
          this.bgmEnabled = this.readBooleanSetting(this.bgmEnabledStorageKey, true);
          this.sfxEnabled = this.readBooleanSetting(this.sfxEnabledStorageKey, true);
          this.vibrationEnabled = this.readBooleanSetting(this.vibrationEnabledStorageKey, this.vibrationEnabled);
        };
        _proto.readBooleanSetting = function readBooleanSetting(key, fallback) {
          var raw = sys.localStorage.getItem(key);
          if (raw === null) {
            return fallback;
          }
          return raw === '1' || raw === 'true';
        };
        _proto.persistBooleanSetting = function persistBooleanSetting(key, value) {
          sys.localStorage.setItem(key, value ? '1' : '0');
        };
        _proto.loadSfxClip = function loadSfxClip(name, onLoaded, fallbacks) {
          if (fallbacks === void 0) {
            fallbacks = [];
          }
          var candidates = [name].concat(fallbacks).filter(function (candidate, index, items) {
            return candidate && items.indexOf(candidate) === index;
          });
          this.tryLoadSfxClip(candidates, 0, onLoaded);
        };
        _proto.tryLoadSfxClip = function tryLoadSfxClip(candidates, index, onLoaded) {
          var _this61 = this;
          if (index >= candidates.length) {
            return;
          }
          var name = candidates[index];
          var cachedClip = this.audioClips.get(name);
          if (cachedClip) {
            onLoaded(cachedClip);
            return;
          }
          if (this.missingAudio.has(name)) {
            this.tryLoadSfxClip(candidates, index + 1, onLoaded);
            return;
          }
          resources.load(this.musicPath + "/" + name, AudioClip, function (error, clip) {
            if (error || !clip) {
              _this61.missingAudio.add(name);
              _this61.tryLoadSfxClip(candidates, index + 1, onLoaded);
              return;
            }
            _this61.audioClips.set(name, clip);
            onLoaded(clip);
          });
        };
        return LinkGameBoard;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "blockPrefab", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "blockPrefabPath", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'prefabs/Tileprefab';
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "backPrefabPath", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'prefabs/Back';
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "coinPrefabPath", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'prefabs/coin';
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "blockClearPrefabPath", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'prefabs/Blockclear';
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "iceBlockPrefabPath", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'prefabs/iceblock';
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "obstaclePrefabPath", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'prefabs/zhangai';
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "minePrefabPath", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'prefabs/dilei';
        }
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "blackPrefabPath", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'prefabs/black';
        }
      }), _descriptor10 = _applyDecoratedDescriptor(_class2.prototype, "cardsPath", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'icons';
        }
      }), _descriptor11 = _applyDecoratedDescriptor(_class2.prototype, "musicPath", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'music';
        }
      }), _descriptor12 = _applyDecoratedDescriptor(_class2.prototype, "columns", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 8;
        }
      }), _descriptor13 = _applyDecoratedDescriptor(_class2.prototype, "rows", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 14;
        }
      }), _descriptor14 = _applyDecoratedDescriptor(_class2.prototype, "typeCount", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0;
        }
      }), _descriptor15 = _applyDecoratedDescriptor(_class2.prototype, "tileWidth", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 70;
        }
      }), _descriptor16 = _applyDecoratedDescriptor(_class2.prototype, "tileHeight", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 77;
        }
      }), _descriptor17 = _applyDecoratedDescriptor(_class2.prototype, "iceOverlayOffsetY", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0;
        }
      }), _descriptor18 = _applyDecoratedDescriptor(_class2.prototype, "iconMaxWidth", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 44.2;
        }
      }), _descriptor19 = _applyDecoratedDescriptor(_class2.prototype, "iconMaxHeight", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 51;
        }
      }), _descriptor20 = _applyDecoratedDescriptor(_class2.prototype, "selectedIconScale", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 1.1;
        }
      }), _descriptor21 = _applyDecoratedDescriptor(_class2.prototype, "doubleClickInterval", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.28;
        }
      }), _descriptor22 = _applyDecoratedDescriptor(_class2.prototype, "maxLives", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 3;
        }
      }), _descriptor23 = _applyDecoratedDescriptor(_class2.prototype, "lifeNodes", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor24 = _applyDecoratedDescriptor(_class2.prototype, "sfxVolume", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.8;
        }
      }), _descriptor25 = _applyDecoratedDescriptor(_class2.prototype, "sfxVolumeBoost", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 2.5;
        }
      }), _descriptor26 = _applyDecoratedDescriptor(_class2.prototype, "removeSfxVolumeBoost", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 1.25;
        }
      }), _descriptor27 = _applyDecoratedDescriptor(_class2.prototype, "bgmVolume", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.15;
        }
      }), _descriptor28 = _applyDecoratedDescriptor(_class2.prototype, "vibrationEnabled", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return true;
        }
      }), _descriptor29 = _applyDecoratedDescriptor(_class2.prototype, "levelId", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 1;
        }
      }), _descriptor30 = _applyDecoratedDescriptor(_class2.prototype, "levelTitle", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return '';
        }
      }), _descriptor31 = _applyDecoratedDescriptor(_class2.prototype, "levelIntroText", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return '';
        }
      }), _descriptor32 = _applyDecoratedDescriptor(_class2.prototype, "showLevelIntro", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return false;
        }
      }), _descriptor33 = _applyDecoratedDescriptor(_class2.prototype, "enableUpwardGravity", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return false;
        }
      }), _descriptor34 = _applyDecoratedDescriptor(_class2.prototype, "enableSpotlight", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return false;
        }
      }), _descriptor35 = _applyDecoratedDescriptor(_class2.prototype, "spotlightBaseRadius", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0;
        }
      }), _descriptor36 = _applyDecoratedDescriptor(_class2.prototype, "spotlightGrowthPerPair", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.5;
        }
      }), _descriptor37 = _applyDecoratedDescriptor(_class2.prototype, "mobileBoardTargetWidth", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 640;
        }
      }), _descriptor38 = _applyDecoratedDescriptor(_class2.prototype, "mobileBoardMaxHeight", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 980;
        }
      }), _descriptor39 = _applyDecoratedDescriptor(_class2.prototype, "mobileBoardMaxCellWidth", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 82;
        }
      }), _descriptor40 = _applyDecoratedDescriptor(_class2.prototype, "maxSfxVolumeScale", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 2.4;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/LinkGameTile.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _inheritsLoose, cclegacy, _decorator, Sprite, UITransform, Vec3, Node, Tween, tween, Color, Component;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Sprite = module.Sprite;
      UITransform = module.UITransform;
      Vec3 = module.Vec3;
      Node = module.Node;
      Tween = module.Tween;
      tween = module.tween;
      Color = module.Color;
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _class;
      cclegacy._RF.push({}, "0548fqVnEBLcrV22hFnNzw/", "LinkGameTile", undefined);
      var ccclass = _decorator.ccclass;
      var LinkGameTile = exports('LinkGameTile', (_dec = ccclass('LinkGameTile'), _dec(_class = /*#__PURE__*/function (_Component) {
        _inheritsLoose(LinkGameTile, _Component);
        function LinkGameTile() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _this.row = 0;
          _this.col = 0;
          _this.type = -1;
          _this.iconSprite = null;
          _this.onSelect = null;
          _this.touchEnabled = false;
          _this.normalColor = new Color(255, 255, 255, 255);
          _this.selectedColor = new Color(255, 242, 142, 255);
          _this.invalidColor = new Color(255, 125, 125, 255);
          _this.hintColor = new Color(120, 240, 255, 255);
          return _this;
        }
        var _proto = LinkGameTile.prototype;
        _proto.setup = function setup(row, col, type, spriteFrame, width, height, onSelect) {
          this.row = row;
          this.col = col;
          this.type = type;
          this.onSelect = onSelect;
          this.touchEnabled = true;
          this.ensureRootTransform(width, height);
          this.iconSprite = this.resolveIconSprite();
          if (this.iconSprite) {
            var _this$iconSprite$node;
            this.iconSprite.spriteFrame = spriteFrame;
            this.iconSprite.sizeMode = Sprite.SizeMode.CUSTOM;
            this.iconSprite.color = this.normalColor;
            var iconTransform = (_this$iconSprite$node = this.iconSprite.node.getComponent(UITransform)) != null ? _this$iconSprite$node : this.iconSprite.node.addComponent(UITransform);
            iconTransform.setContentSize(width, height);
          }
          this.node.active = true;
          this.node.setScale(Vec3.ONE);
          if (this.node.isValid) {
            this.node.off(Node.EventType.TOUCH_END, this.handleTouchEnd, this);
            this.node.on(Node.EventType.TOUCH_END, this.handleTouchEnd, this);
          }
        };
        _proto.setSelected = function setSelected(selected) {
          Tween.stopAllByTarget(this.node);
          this.node.setScale(selected ? new Vec3(1.08, 1.08, 1) : Vec3.ONE);
          if (this.iconSprite) {
            this.iconSprite.color = selected ? this.selectedColor : this.normalColor;
          }
        };
        _proto.setTouchEnabled = function setTouchEnabled(enabled) {
          this.touchEnabled = enabled;
        };
        _proto.playInvalid = function playInvalid() {
          var _this2 = this;
          if (this.iconSprite) {
            this.iconSprite.color = this.invalidColor;
          }
          Tween.stopAllByTarget(this.node);
          tween(this.node).to(0.05, {
            scale: new Vec3(0.94, 0.94, 1)
          }).to(0.05, {
            scale: new Vec3(1.06, 1.06, 1)
          }).to(0.05, {
            scale: Vec3.ONE
          }).call(function () {
            if (_this2.iconSprite) {
              _this2.iconSprite.color = _this2.normalColor;
            }
          }).start();
        };
        _proto.playHint = function playHint() {
          var _this3 = this;
          if (this.iconSprite) {
            this.iconSprite.color = this.hintColor;
          }
          Tween.stopAllByTarget(this.node);
          tween(this.node).to(0.08, {
            scale: new Vec3(1.1, 1.1, 1)
          }).to(0.08, {
            scale: Vec3.ONE
          }).delay(0.35).call(function () {
            if (_this3.iconSprite) {
              _this3.iconSprite.color = _this3.normalColor;
            }
          }).start();
        };
        _proto.playEliminate = function playEliminate(onDone) {
          var _this4 = this;
          this.touchEnabled = false;
          if (this.iconSprite) {
            this.iconSprite.color = this.normalColor;
          }
          Tween.stopAllByTarget(this.node);
          tween(this.node).to(0.12, {
            scale: new Vec3(0.1, 0.1, 1)
          }).call(function () {
            _this4.node.active = false;
            onDone == null || onDone();
          }).start();
        };
        _proto.onDestroy = function onDestroy() {
          var _this$node;
          if (!((_this$node = this.node) != null && _this$node.isValid)) {
            return;
          }
          this.node.off(Node.EventType.TOUCH_END, this.handleTouchEnd, this);
        };
        _proto.handleTouchEnd = function handleTouchEnd() {
          var _this$onSelect;
          if (!this.touchEnabled || this.type < 0) {
            return;
          }
          (_this$onSelect = this.onSelect) == null || _this$onSelect.call(this, this);
        };
        _proto.ensureRootTransform = function ensureRootTransform(width, height) {
          var _this$node$getCompone;
          var transform = (_this$node$getCompone = this.node.getComponent(UITransform)) != null ? _this$node$getCompone : this.node.addComponent(UITransform);
          transform.setContentSize(width, height);
        };
        _proto.resolveIconSprite = function resolveIconSprite() {
          var _this$node$getCompone2;
          var iconNode = this.node.getChildByName('icon');
          if (iconNode) {
            var _iconNode$getComponen;
            return (_iconNode$getComponen = iconNode.getComponent(Sprite)) != null ? _iconNode$getComponen : iconNode.addComponent(Sprite);
          }
          return (_this$node$getCompone2 = this.node.getComponent(Sprite)) != null ? _this$node$getCompone2 : this.node.addComponent(Sprite);
        };
        return LinkGameTile;
      }(Component)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/LoadingController.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './MainMenuController.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createForOfIteratorHelperLoose, cclegacy, _decorator, Label, Node, VideoPlayer, Button, sys, director, Component, MainMenuController;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
      Node = module.Node;
      VideoPlayer = module.VideoPlayer;
      Button = module.Button;
      sys = module.sys;
      director = module.director;
      Component = module.Component;
    }, function (module) {
      MainMenuController = module.MainMenuController;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _descriptor10;
      cclegacy._RF.push({}, "704df9zrPNEpJoxMAkyIsYn", "LoadingController", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var LoadingController = exports('LoadingController', (_dec = ccclass('LoadingController'), _dec2 = property(Label), _dec3 = property(Label), _dec4 = property(Node), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(LoadingController, _Component);
        function LoadingController() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "progressLabel", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "titleLabel", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "targetScene", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "minShowSeconds", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "maxWaitSeconds", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "preloadTimeoutSeconds", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "requireTapToPlay", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "playButtonNames", _descriptor8, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "introPoster", _descriptor9, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "introPosterNames", _descriptor10, _assertThisInitialized(_this));
          _this.didLoadTarget = false;
          _this.introVideo = null;
          _this.didStartIntroVideo = false;
          _this.shouldPlayIntroWithSound = false;
          _this.playButtonNode = null;
          return _this;
        }
        var _proto = LoadingController.prototype;
        _proto.onLoad = function onLoad() {
          var _this2 = this;
          MainMenuController.resetSessionProgress();
          this.introVideo = this.findIntroVideoPlayer();
          if (this.introVideo) {
            this.configureIntroVideo(false);
            this.introVideo.node.on(VideoPlayer.EventType.COMPLETED, this.loadTargetScene, this);
            this.introVideo.node.on(VideoPlayer.EventType.ERROR, this.loadTargetSceneAfterVideoFailure, this);
            this.introVideo.node.on(VideoPlayer.EventType.PLAYING, this.markIntroVideoStarted, this);
            if (this.requireTapToPlay) {
              this.prepareTapToPlay();
            } else {
              this.introVideo.node.on(VideoPlayer.EventType.META_LOADED, this.tryPlayIntroVideo, this);
              this.introVideo.node.on(VideoPlayer.EventType.READY_TO_PLAY, this.tryPlayIntroVideo, this);
              this.scheduleOnce(this.tryPlayIntroVideo, 0.15);
              this.scheduleOnce(this.handleIntroVideoStartTimeout, Math.max(3, this.maxWaitSeconds));
            }
            return;
          }
          this.scheduleOnce(function () {
            return _this2.loadTargetScene();
          }, Math.max(0.8, this.maxWaitSeconds));
        };
        _proto.update = function update() {
          var video = this.introVideo;
          if (!video || this.didLoadTarget || !this.didStartIntroVideo) {
            return;
          }
          var duration = video.duration;
          if (Number.isFinite(duration) && duration > 0 && video.currentTime >= duration - 0.12) {
            this.loadTargetScene();
          }
        };
        _proto.onDestroy = function onDestroy() {
          var _video$node, _this$playButtonNode;
          var video = this.introVideo;
          if (video != null && (_video$node = video.node) != null && _video$node.isValid) {
            video.node.off(VideoPlayer.EventType.COMPLETED, this.loadTargetScene, this);
            video.node.off(VideoPlayer.EventType.ERROR, this.loadTargetSceneAfterVideoFailure, this);
            video.node.off(VideoPlayer.EventType.META_LOADED, this.tryPlayIntroVideo, this);
            video.node.off(VideoPlayer.EventType.READY_TO_PLAY, this.tryPlayIntroVideo, this);
            video.node.off(VideoPlayer.EventType.PLAYING, this.markIntroVideoStarted, this);
          }
          if ((_this$playButtonNode = this.playButtonNode) != null && _this$playButtonNode.isValid) {
            this.playButtonNode.off(Node.EventType.TOUCH_END, this.startIntroFromGesture, this);
          }
          this.unschedule(this.tryPlayIntroVideo);
          this.unschedule(this.handleIntroVideoStartTimeout);
          this.introVideo = null;
          this.playButtonNode = null;
        };
        _proto.prepareTapToPlay = function prepareTapToPlay() {
          var _video$node2, _this$playButtonNode2;
          var video = this.introVideo;
          if (video != null && (_video$node2 = video.node) != null && _video$node2.isValid) {
            video.node.active = false;
            video.currentTime = 0;
          }
          var poster = this.resolveIntroPoster();
          if (poster != null && poster.isValid) {
            poster.active = true;
            poster.setSiblingIndex(0);
          }
          this.playButtonNode = this.findPlayButtonNode();
          if (!((_this$playButtonNode2 = this.playButtonNode) != null && _this$playButtonNode2.isValid)) {
            return;
          }
          this.playButtonNode.active = true;
          var parent = this.playButtonNode.parent;
          if (parent) {
            this.playButtonNode.setSiblingIndex(parent.children.length - 1);
          }
          this.playButtonNode.off(Node.EventType.TOUCH_END, this.startIntroFromGesture, this);
          this.playButtonNode.on(Node.EventType.TOUCH_END, this.startIntroFromGesture, this);
          var button = this.playButtonNode.getComponent(Button);
          if (button) {
            button.interactable = true;
          }
        };
        _proto.startIntroFromGesture = function startIntroFromGesture() {
          var _this$playButtonNode3;
          if (this.didLoadTarget) {
            return;
          }
          if ((_this$playButtonNode3 = this.playButtonNode) != null && _this$playButtonNode3.isValid) {
            this.playButtonNode.off(Node.EventType.TOUCH_END, this.startIntroFromGesture, this);
            this.playButtonNode.active = false;
          }
          var poster = this.resolveIntroPoster();
          if (poster != null && poster.isValid) {
            poster.active = false;
          }
          this.playButtonNode = null;
          this.shouldPlayIntroWithSound = true;
          this.configureIntroVideo(true);
          this.tryPlayIntroVideo();
          this.scheduleOnce(this.handleIntroVideoStartTimeout, Math.max(3, this.maxWaitSeconds));
        };
        _proto.configureIntroVideo = function configureIntroVideo(allowSound) {
          var video = this.introVideo;
          if (!video) {
            return;
          }
          video.playOnAwake = false;
          video.loop = false;
          video.mute = !allowSound;
          video.volume = allowSound ? 1 : 0;
          var nativeVideo = video.nativeVideo;
          if (!nativeVideo) {
            return;
          }
          nativeVideo.muted = !allowSound;
          nativeVideo.defaultMuted = !allowSound;
          nativeVideo.autoplay = false;
          nativeVideo.playsInline = true;
          nativeVideo.preload = 'auto';
          if (allowSound) {
            nativeVideo.removeAttribute('muted');
          } else {
            nativeVideo.setAttribute('muted', 'true');
          }
          nativeVideo.setAttribute('playsinline', 'true');
          nativeVideo.setAttribute('webkit-playsinline', 'true');
        };
        _proto.tryPlayIntroVideo = function tryPlayIntroVideo() {
          var _video$node3;
          var video = this.introVideo;
          if (!video || this.didLoadTarget || this.didStartIntroVideo || !((_video$node3 = video.node) != null && _video$node3.isValid)) {
            return;
          }
          this.configureIntroVideo(this.shouldPlayIntroWithSound);
          video.node.active = true;
          var parent = video.node.parent;
          if (parent) {
            video.node.setSiblingIndex(parent.children.length - 1);
          }
          video.currentTime = 0;
          video.play();
        };
        _proto.markIntroVideoStarted = function markIntroVideoStarted() {
          this.didStartIntroVideo = true;
        };
        _proto.handleIntroVideoStartTimeout = function handleIntroVideoStartTimeout() {
          if (this.didLoadTarget || this.didStartIntroVideo) {
            return;
          }
          this.loadTargetSceneAfterVideoFailure();
        };
        _proto.loadTargetSceneAfterVideoFailure = function loadTargetSceneAfterVideoFailure() {
          var _this3 = this;
          this.scheduleOnce(function () {
            return _this3.loadTargetScene();
          }, Math.max(0.1, this.minShowSeconds));
        };
        _proto.loadTargetScene = function loadTargetScene() {
          var _this4 = this;
          if (this.didLoadTarget) {
            return;
          }
          this.didLoadTarget = true;
          var target = this.normalizeSceneName(this.targetScene) || 'Main';
          if (this.progressLabel) {
            this.progressLabel.string = 'Loading...';
          }
          if (target === 'Main') {
            var bgmEnabled = sys.localStorage.getItem('mangdao.bgmEnabled') !== 'false';
            MainMenuController.playSharedBgm('music', 'bgm2', 0.15, bgmEnabled);
            director.loadScene(target);
            return;
          }
          var sceneLoadIssued = false;
          var loadSceneNow = function loadSceneNow() {
            var _this4$node;
            if (sceneLoadIssued || !((_this4$node = _this4.node) != null && _this4$node.isValid)) {
              return;
            }
            sceneLoadIssued = true;
            director.loadScene(target);
          };
          this.scheduleOnce(loadSceneNow, Math.max(0.3, this.preloadTimeoutSeconds));
          director.preloadScene(target, function () {}, function (error) {
            if (error) {
              loadSceneNow();
              return;
            }
            loadSceneNow();
          });
        };
        _proto.normalizeSceneName = function normalizeSceneName(sceneName) {
          var trimmed = sceneName.trim();
          return trimmed.endsWith('.scene') ? trimmed.slice(0, -'.scene'.length) : trimmed;
        };
        _proto.findPlayButtonNode = function findPlayButtonNode() {
          var names = this.playButtonNames.split(',').map(function (name) {
            return name.trim();
          }).filter(Boolean);
          return this.findNodeByNames(this.node, names);
        };
        _proto.resolveIntroPoster = function resolveIntroPoster() {
          var _this$introPoster;
          if ((_this$introPoster = this.introPoster) != null && _this$introPoster.isValid) {
            return this.introPoster;
          }
          var names = this.introPosterNames.split(',').map(function (name) {
            return name.trim();
          }).filter(Boolean);
          this.introPoster = this.findNodeByNames(this.node, names);
          return this.introPoster;
        };
        _proto.findIntroVideoPlayer = function findIntroVideoPlayer() {
          return this.findVideoPlayerInNode(this.node);
        };
        _proto.findVideoPlayerInNode = function findVideoPlayerInNode(root) {
          var video = root.getComponent(VideoPlayer);
          if (video) {
            return video;
          }
          for (var _iterator = _createForOfIteratorHelperLoose(root.children), _step; !(_step = _iterator()).done;) {
            var child = _step.value;
            var found = this.findVideoPlayerInNode(child);
            if (found) {
              return found;
            }
          }
          return null;
        };
        _proto.findNodeByNames = function findNodeByNames(root, names) {
          if (names.includes(root.name)) {
            return root;
          }
          for (var _iterator2 = _createForOfIteratorHelperLoose(root.children), _step2; !(_step2 = _iterator2()).done;) {
            var child = _step2.value;
            var found = this.findNodeByNames(child, names);
            if (found) {
              return found;
            }
          }
          return null;
        };
        return LoadingController;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "progressLabel", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "titleLabel", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "targetScene", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'Main';
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "minShowSeconds", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 1;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "maxWaitSeconds", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 12;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "preloadTimeoutSeconds", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 1.5;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "requireTapToPlay", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return true;
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "playButtonNames", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'Play,Paly';
        }
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "introPoster", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor10 = _applyDecoratedDescriptor(_class2.prototype, "introPosterNames", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'intro,IntroPoster,Poster';
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/main", ['./LinkGameBoard.ts', './LinkGameTile.ts', './LoadingController.ts', './MainMenuController.ts', './PausePanel.ts', './PauseSettingSwitch.ts'], function () {
  return {
    setters: [null, null, null, null, null, null],
    execute: function () {}
  };
});

System.register("chunks:///_virtual/MainMenuController.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createForOfIteratorHelperLoose, cclegacy, _decorator, Node, Button, director, Label, resources, AudioClip, Layout, Animation, AnimationClip, Sprite, Color, UITransform, Vec3, Graphics, UIOpacity, tween, Tween, AudioSource, sys, Component;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Node = module.Node;
      Button = module.Button;
      director = module.director;
      Label = module.Label;
      resources = module.resources;
      AudioClip = module.AudioClip;
      Layout = module.Layout;
      Animation = module.Animation;
      AnimationClip = module.AnimationClip;
      Sprite = module.Sprite;
      Color = module.Color;
      UITransform = module.UITransform;
      Vec3 = module.Vec3;
      Graphics = module.Graphics;
      UIOpacity = module.UIOpacity;
      tween = module.tween;
      Tween = module.Tween;
      AudioSource = module.AudioSource;
      sys = module.sys;
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _descriptor10, _descriptor11, _descriptor12, _descriptor13, _descriptor14, _descriptor15, _class3;
      cclegacy._RF.push({}, "56ceauzMYdPB4sKl275ghRJ", "MainMenuController", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var MainMenuController = exports('MainMenuController', (_dec = ccclass('MainMenuController'), _dec(_class = (_class2 = (_class3 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(MainMenuController, _Component);
        function MainMenuController() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "gameButtonName", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "gameLabelName", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "selectButtonName", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "skinButtonName", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "homeButtonName", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "backButtonName", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "selectSceneName", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "skinSceneName", _descriptor8, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "mainSceneName", _descriptor9, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "maxLevel", _descriptor10, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "musicPath", _descriptor11, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "clickSfxName", _descriptor12, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "clickSfxVolume", _descriptor13, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "bgmClipName", _descriptor14, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "bgmVolume", _descriptor15, _assertThisInitialized(_this));
          _this.bgmEnabledStorageKey = 'mangdao.bgmEnabled';
          _this.audioSource = null;
          _this.clickClip = null;
          _this.buttonHandlers = new Map();
          _this.skinItemHandlers = new Map();
          _this.defaultHeroSpriteFrame = null;
          _this.activeSkinConfirmPopup = null;
          _this.skinAnimationRequestIds = new Map();
          return _this;
        }
        var _proto = MainMenuController.prototype;
        _proto.onLoad = function onLoad() {
          var _this$node$scene$name,
            _this$node$scene,
            _this2 = this;
          var sceneName = (_this$node$scene$name = (_this$node$scene = this.node.scene) == null ? void 0 : _this$node$scene.name) != null ? _this$node$scene$name : '';
          this.preloadClickSfx();
          this.updateGameButtonLabel();
          if (sceneName === 'Skin') {
            this.refreshSkinShop();
          } else if (sceneName === 'Main') {
            this.refreshMainEquippedSkin(true);
            this.setupMainBgm();
          }
          this.bindNamedButton(this.gameButtonName, function () {
            return _this2.loadCurrentLevelScene();
          });
          this.bindNamedButton(this.selectButtonName, function () {
            return _this2.loadSceneByName(_this2.selectSceneName);
          });
          this.bindNamedButton(this.skinButtonName, function () {
            return _this2.loadSceneByName(_this2.skinSceneName);
          });
          this.bindNamedButton(this.homeButtonName, function () {
            return _this2.loadSceneByName(_this2.mainSceneName);
          }, false);
          this.bindNamedButton(this.backButtonName, function () {
            return _this2.loadSceneByName(_this2.mainSceneName);
          }, false);
          if (sceneName === 'Select') {
            this.bindLevelSelectButtons();
          }
        };
        _proto.onDestroy = function onDestroy() {
          for (var _iterator = _createForOfIteratorHelperLoose(this.buttonHandlers), _step; !(_step = _iterator()).done;) {
            var _step$value = _step.value,
              node = _step$value[0],
              handler = _step$value[1];
            if (!(node != null && node.isValid)) {
              continue;
            }
            node.off(Node.EventType.TOUCH_END, handler, this);
          }
          this.buttonHandlers.clear();
          this.closeSkinUnlockConfirm();
          for (var _iterator2 = _createForOfIteratorHelperLoose(this.skinItemHandlers), _step2; !(_step2 = _iterator2()).done;) {
            var _step2$value = _step2.value,
              _node = _step2$value[0],
              _handler = _step2$value[1];
            if (!(_node != null && _node.isValid)) {
              continue;
            }
            _node.off(Node.EventType.TOUCH_END, _handler, this);
          }
          this.skinItemHandlers.clear();
        };
        _proto.bindNamedButton = function bindNamedButton(nodeName, callback, warnIfMissing) {
          var _this$node$scene2,
            _this3 = this;
          if (warnIfMissing === void 0) {
            warnIfMissing = true;
          }
          var buttonNode = this.findNodeByName((_this$node$scene2 = this.node.scene) != null ? _this$node$scene2 : this.node, nodeName);
          if (!buttonNode) {
            if (warnIfMissing) {
              console.warn("[MainMenuController] Button node not found: " + nodeName);
            }
            return;
          }
          var button = buttonNode.getComponent(Button);
          if (!button) {
            console.warn("[MainMenuController] Node has no Button component: " + nodeName);
            return;
          }
          var previous = this.buttonHandlers.get(buttonNode);
          if (previous && buttonNode.isValid) {
            buttonNode.off(Node.EventType.TOUCH_END, previous, this);
          }
          var wrapped = function wrapped() {
            _this3.playButtonClickSfx();
            callback();
          };
          this.buttonHandlers.set(buttonNode, wrapped);
          if (buttonNode.isValid) {
            buttonNode.on(Node.EventType.TOUCH_END, wrapped, this);
          }
        };
        _proto.loadSceneByName = function loadSceneByName(sceneName) {
          var fallbackSceneName = 'Main';
          var trimmed = sceneName.trim();
          var normalized = trimmed.endsWith('.scene') ? trimmed.slice(0, trimmed.length - '.scene'.length) : trimmed;
          var targetScene = normalized || fallbackSceneName;
          if (targetScene === this.mainSceneName || targetScene === this.selectSceneName || targetScene === this.skinSceneName) {
            director.loadScene(targetScene);
            return;
          }
          this.preloadAndLoadScene(targetScene);
        };
        _proto.loadCurrentLevelScene = function loadCurrentLevelScene() {
          var level = MainMenuController.getCurrentLevel(this.maxLevel);
          this.preloadAndLoadScene(MainMenuController.getGameSceneName(level));
        };
        _proto.bindLevelSelectButtons = function bindLevelSelectButtons() {
          var _this$node$scene3,
            _this4 = this;
          var root = (_this$node$scene3 = this.node.scene) != null ? _this$node$scene3 : this.node;
          var buttons = this.collectNodes(root).filter(function (node) {
            return /^SelectButton(?:-\d+)?$/.test(node.name);
          }).sort(function (a, b) {
            return _this4.getSelectButtonIndex(a.name) - _this4.getSelectButtonIndex(b.name);
          });
          buttons.forEach(function (node, index) {
            var level = index + 1;
            _this4.bindNamedButton(node.name, function () {
              MainMenuController.setCurrentLevel(level, _this4.maxLevel);
              _this4.preloadAndLoadScene(MainMenuController.getGameSceneName(level));
            }, false);
          });
        };
        _proto.preloadAndLoadScene = function preloadAndLoadScene(sceneName) {
          var _this5 = this;
          var sceneLoadIssued = false;
          var loadSceneNow = function loadSceneNow() {
            var _this5$node;
            if (sceneLoadIssued || !((_this5$node = _this5.node) != null && _this5$node.isValid)) {
              return;
            }
            sceneLoadIssued = true;
            director.loadScene(sceneName);
          };
          this.scheduleOnce(loadSceneNow, 1.5);
          director.preloadScene(sceneName, function () {}, function (error) {
            if (error) {
              loadSceneNow();
              return;
            }
            loadSceneNow();
          });
        };
        _proto.updateGameButtonLabel = function updateGameButtonLabel() {
          var _this$node$scene4, _this$findNodeByName;
          var gameNode = this.findNodeByName((_this$node$scene4 = this.node.scene) != null ? _this$node$scene4 : this.node, this.gameButtonName);
          if (!gameNode) {
            return;
          }
          var label = (_this$findNodeByName = this.findNodeByName(gameNode, this.gameLabelName)) == null ? void 0 : _this$findNodeByName.getComponent(Label);
          if (!label) {
            return;
          }
          var level = MainMenuController.getCurrentLevel(this.maxLevel);
          label.string = "\u7B2C" + level + "\u5173";
        };
        _proto.collectNodes = function collectNodes(root) {
          var result = [];
          var stack = [root];
          while (stack.length > 0) {
            var current = stack.pop();
            result.push(current);
            for (var _iterator3 = _createForOfIteratorHelperLoose(current.children), _step3; !(_step3 = _iterator3()).done;) {
              var child = _step3.value;
              stack.push(child);
            }
          }
          return result;
        };
        _proto.getSelectButtonIndex = function getSelectButtonIndex(name) {
          if (name === 'SelectButton') {
            return 0;
          }
          var matched = name.match(/^SelectButton-(\d+)$/);
          return matched ? Number(matched[1]) : Number.MAX_SAFE_INTEGER;
        };
        MainMenuController.getCurrentLevel = function getCurrentLevel(maxLevel) {
          if (maxLevel === void 0) {
            maxLevel = 30;
          }
          var parsed = MainMenuController.getSessionState().currentLevel;
          if (!Number.isFinite(parsed)) {
            return 1;
          }
          return Math.max(1, Math.min(maxLevel, Math.floor(parsed)));
        };
        MainMenuController.setCurrentLevel = function setCurrentLevel(level, maxLevel) {
          if (maxLevel === void 0) {
            maxLevel = 30;
          }
          var safeLevel = Math.max(1, Math.min(maxLevel, Math.floor(level)));
          MainMenuController.getSessionState().currentLevel = safeLevel;
        };
        MainMenuController.getFashionCoins = function getFashionCoins() {
          return Math.max(0, Math.floor(MainMenuController.getSessionState().fashionCoins));
        };
        MainMenuController.addFashionCoins = function addFashionCoins(amount) {
          var state = MainMenuController.getSessionState();
          state.fashionCoins = Math.max(0, Math.floor(state.fashionCoins + amount));
          return state.fashionCoins;
        };
        MainMenuController.spendFashionCoins = function spendFashionCoins(amount) {
          var safeAmount = Math.max(0, Math.floor(amount));
          var state = MainMenuController.getSessionState();
          if (state.fashionCoins < safeAmount) {
            return false;
          }
          state.fashionCoins -= safeAmount;
          return true;
        };
        MainMenuController.unlockSkin = function unlockSkin(skinId) {
          var state = MainMenuController.getSessionState();
          if (!state.unlockedSkinIds.includes(skinId)) {
            state.unlockedSkinIds.push(skinId);
          }
        };
        MainMenuController.isSkinUnlocked = function isSkinUnlocked(skinId) {
          return MainMenuController.getSessionState().unlockedSkinIds.includes(skinId);
        };
        MainMenuController.equipSkin = function equipSkin(skinId, spriteFrame) {
          if (spriteFrame === void 0) {
            spriteFrame = null;
          }
          if (!MainMenuController.isSkinUnlocked(skinId)) {
            return;
          }
          var state = MainMenuController.getSessionState();
          state.equippedSkinId = skinId;
          if (spriteFrame) {
            state.equippedSkinSpriteFrame = spriteFrame;
          }
        };
        MainMenuController.getEquippedSkinId = function getEquippedSkinId() {
          return MainMenuController.getSessionState().equippedSkinId;
        };
        MainMenuController.getEquippedSkinSpriteFrame = function getEquippedSkinSpriteFrame() {
          var _MainMenuController$g;
          return (_MainMenuController$g = MainMenuController.getSessionState().equippedSkinSpriteFrame) != null ? _MainMenuController$g : null;
        };
        MainMenuController.playSharedBgm = function playSharedBgm(musicPath, clipName, volume, enabled) {
          if (musicPath === void 0) {
            musicPath = 'music';
          }
          if (clipName === void 0) {
            clipName = 'bgm2';
          }
          if (volume === void 0) {
            volume = 0.15;
          }
          if (enabled === void 0) {
            enabled = true;
          }
          var source = MainMenuController.ensureSharedBgmSource();
          source.volume = enabled ? volume : 0;
          if (!enabled) {
            if (source.playing) {
              source.pause();
            }
            return;
          }
          if (MainMenuController.sharedBgmClip) {
            source.clip = MainMenuController.sharedBgmClip;
            source.loop = true;
            if (!source.playing) {
              source.play();
            }
            return;
          }
          if (MainMenuController.sharedBgmLoading) {
            return;
          }
          MainMenuController.sharedBgmLoading = true;
          resources.load(musicPath + "/" + clipName, AudioClip, function (error, clip) {
            MainMenuController.sharedBgmLoading = false;
            if (error || !clip) {
              return;
            }
            MainMenuController.sharedBgmClip = clip;
            var currentSource = MainMenuController.ensureSharedBgmSource();
            currentSource.clip = clip;
            currentSource.loop = true;
            currentSource.volume = enabled ? volume : 0;
            if (enabled && !currentSource.playing) {
              currentSource.play();
            }
          });
        };
        MainMenuController.setSharedBgmEnabled = function setSharedBgmEnabled(enabled, volume) {
          if (volume === void 0) {
            volume = 0.15;
          }
          var source = MainMenuController.sharedBgmSource;
          if (!(source != null && source.isValid)) {
            return;
          }
          source.volume = enabled ? volume : 0;
          if (enabled) {
            if (source.clip && !source.playing) {
              source.play();
            }
          } else if (source.playing) {
            source.pause();
          }
        };
        MainMenuController.resetSessionProgress = function resetSessionProgress() {
          var state = MainMenuController.getSessionState();
          state.currentLevel = 1;
          state.fashionCoins = 20;
          state.unlockedSkinIds = [MainMenuController.defaultSkinId];
          state.equippedSkinId = MainMenuController.defaultSkinId;
          state.equippedSkinSpriteFrame = null;
        };
        MainMenuController.getGameSceneName = function getGameSceneName(level) {
          return "GameScene-" + String(level).padStart(3, '0');
        };
        MainMenuController.getSessionState = function getSessionState() {
          var globalStore = globalThis;
          var state = globalStore[MainMenuController.sessionStateKey];
          if (!state) {
            state = {
              currentLevel: 1,
              fashionCoins: 20,
              unlockedSkinIds: [MainMenuController.defaultSkinId],
              equippedSkinId: MainMenuController.defaultSkinId,
              equippedSkinSpriteFrame: null
            };
            globalStore[MainMenuController.sessionStateKey] = state;
          }
          return state;
        };
        _proto.refreshSkinShop = function refreshSkinShop() {
          var _this$node$scene5,
            _this$node$scene6,
            _this6 = this,
            _ref,
            _this$findNodeByName2,
            _allItems$,
            _content$getComponent;
          var currentSkinRoot = this.findNodeByName((_this$node$scene5 = this.node.scene) != null ? _this$node$scene5 : this.node, 'CurrentSkin');
          var skinScrollView = this.findNodeByName((_this$node$scene6 = this.node.scene) != null ? _this$node$scene6 : this.node, 'SkinScrollView');
          if (!currentSkinRoot || !skinScrollView) {
            return;
          }
          this.rememberDefaultHeroSprite();
          this.updateSkinCoinLabels();
          this.hideLegacyScrollHeroItem(skinScrollView);
          var allItems = this.collectNodes(skinScrollView).filter(function (node) {
            return /^SkinItem\d+$/.test(node.name);
          }).sort(function (a, b) {
            return _this6.getSkinSortOrder(a) - _this6.getSkinSortOrder(b);
          });
          var content = (_ref = (_this$findNodeByName2 = this.findNodeByName(skinScrollView, 'content')) != null ? _this$findNodeByName2 : (_allItems$ = allItems[0]) == null ? void 0 : _allItems$.parent) != null ? _ref : null;
          var layout = (_content$getComponent = content == null ? void 0 : content.getComponent(Layout)) != null ? _content$getComponent : null;
          if (layout) {
            layout.paddingTop = Math.max(layout.paddingTop, 28);
          }
          allItems.forEach(function (item) {
            return _this6.prepareDefaultHeroItem(item);
          });
          var visibleItems = allItems.filter(function (item) {
            return item.active;
          });
          visibleItems.forEach(function (item, index) {
            item.setSiblingIndex(index);
            _this6.refreshSkinItem(item);
            _this6.bindSkinItem(item);
          });
          layout == null || layout.updateLayout();
          this.refreshCurrentSkin();
        };
        _proto.hideLegacyScrollHeroItem = function hideLegacyScrollHeroItem(skinScrollView) {
          for (var _iterator4 = _createForOfIteratorHelperLoose(this.collectNodes(skinScrollView)), _step4; !(_step4 = _iterator4()).done;) {
            var node = _step4.value;
            if (node.name === 'Hero') {
              node.active = false;
            }
          }
        };
        _proto.refreshMainEquippedSkin = function refreshMainEquippedSkin(playAnimation) {
          var _this$node$scene7, _mainHero$parent;
          if (playAnimation === void 0) {
            playAnimation = true;
          }
          var scene = (_this$node$scene7 = this.node.scene) != null ? _this$node$scene7 : this.node;
          var mainHero = this.findNodeByName(scene, 'hero');
          var skinParent = (_mainHero$parent = mainHero == null ? void 0 : mainHero.parent) != null ? _mainHero$parent : null;
          if (!mainHero || !skinParent) {
            return;
          }
          var skinNodes = skinParent.children.filter(function (child) {
            return /^skin\d+$/.test(child.name);
          });
          if (skinNodes.length === 0) {
            return;
          }
          var equippedNodeName = this.getMainEquippedSkinNodeName();
          mainHero.active = equippedNodeName === null;
          for (var _iterator5 = _createForOfIteratorHelperLoose(skinNodes), _step5; !(_step5 = _iterator5()).done;) {
            var skinNode = _step5.value;
            var shouldShow = skinNode.name === equippedNodeName;
            skinNode.active = shouldShow;
            var animation = skinNode.getComponent(Animation);
            if (shouldShow && playAnimation) {
              this.playSkinNodeAnimation(skinNode);
            } else {
              var _this$skinAnimationRe;
              this.skinAnimationRequestIds.set(skinNode.name, ((_this$skinAnimationRe = this.skinAnimationRequestIds.get(skinNode.name)) != null ? _this$skinAnimationRe : 0) + 1);
              animation == null || animation.stop();
            }
          }
        };
        _proto.getMainEquippedSkinNodeName = function getMainEquippedSkinNodeName() {
          var equippedId = MainMenuController.getEquippedSkinId();
          if (equippedId === MainMenuController.defaultSkinId) {
            return null;
          }
          var matched = equippedId.match(/^SkinItem0*(\d+)$/);
          if (!matched) {
            return null;
          }
          return "skin" + Number(matched[1]);
        };
        _proto.preloadEquippedMainSkinAnimation = function preloadEquippedMainSkinAnimation(onComplete) {
          var skinNodeName = this.getMainEquippedSkinNodeName();
          if (!skinNodeName || MainMenuController.skinAnimationClipCache.has(skinNodeName)) {
            onComplete == null || onComplete();
            return;
          }
          resources.load(MainMenuController.mainSkinAnimationPath + "/" + skinNodeName, AnimationClip, function (clipError, clip) {
            if (!clipError && clip) {
              MainMenuController.skinAnimationClipCache.set(skinNodeName, clip);
            }
            onComplete == null || onComplete();
          });
        };
        _proto.preloadMainSkinAnimation = function preloadMainSkinAnimation(skinId) {
          var skinNodeName = this.getMainSkinNodeNameFromSkinId(skinId);
          if (!skinNodeName || MainMenuController.skinAnimationClipCache.has(skinNodeName)) {
            return;
          }
          resources.load(MainMenuController.mainSkinAnimationPath + "/" + skinNodeName, AnimationClip, function (clipError, clip) {
            if (!clipError && clip) {
              MainMenuController.skinAnimationClipCache.set(skinNodeName, clip);
            }
          });
        };
        _proto.getMainSkinNodeNameFromSkinId = function getMainSkinNodeNameFromSkinId(skinId) {
          if (skinId === MainMenuController.defaultSkinId) {
            return null;
          }
          var matched = skinId.match(/^SkinItem0*(\d+)$/);
          return matched ? "skin" + Number(matched[1]) : null;
        };
        _proto.playSkinNodeAnimation = function playSkinNodeAnimation(skinNode) {
          var _this$skinAnimationRe2,
            _this7 = this;
          var requestId = ((_this$skinAnimationRe2 = this.skinAnimationRequestIds.get(skinNode.name)) != null ? _this$skinAnimationRe2 : 0) + 1;
          this.skinAnimationRequestIds.set(skinNode.name, requestId);
          var cachedClip = MainMenuController.skinAnimationClipCache.get(skinNode.name);
          if (cachedClip) {
            this.playLoadedSkinClip(skinNode, cachedClip);
            return;
          }
          resources.load(MainMenuController.mainSkinAnimationPath + "/" + skinNode.name, AnimationClip, function (clipError, clip) {
            if (clipError || !clip) {
              console.warn("[MainMenuController] Skin animation not found: " + skinNode.name);
              return;
            }
            if (_this7.skinAnimationRequestIds.get(skinNode.name) !== requestId) {
              return;
            }
            MainMenuController.skinAnimationClipCache.set(skinNode.name, clip);
            _this7.playLoadedSkinClip(skinNode, clip);
          });
        };
        _proto.playLoadedSkinClip = function playLoadedSkinClip(skinNode, clip) {
          var _skinNode$getComponen;
          if (!skinNode.isValid || !skinNode.activeInHierarchy) {
            return;
          }
          var animation = (_skinNode$getComponen = skinNode.getComponent(Animation)) != null ? _skinNode$getComponen : skinNode.addComponent(Animation);
          animation.stop();
          if (!animation.clips.includes(clip)) {
            animation.addClip(clip);
          }
          animation.defaultClip = clip;
          animation.play(clip.name);
        };
        _proto.updateSkinCoinLabels = function updateSkinCoinLabels() {
          var _this$node$scene8,
            _this8 = this;
          var labels = this.collectNodes((_this$node$scene8 = this.node.scene) != null ? _this$node$scene8 : this.node).filter(function (node) {
            return node.name === 'CoinCount' && _this8.isInFashionCoinHeader(node);
          }).map(function (node) {
            return node.getComponent(Label);
          }).filter(function (label) {
            return !!label;
          });
          for (var _iterator6 = _createForOfIteratorHelperLoose(labels), _step6; !(_step6 = _iterator6()).done;) {
            var label = _step6.value;
            label.string = "" + MainMenuController.getFashionCoins();
          }
        };
        _proto.isInFashionCoinHeader = function isInFashionCoinHeader(node) {
          var current = node.parent;
          while (current) {
            if (current.name === 'FashionCoin') {
              return true;
            }
            if (/^SkinItem\d+$/.test(current.name)) {
              return false;
            }
            current = current.parent;
          }
          return false;
        };
        _proto.refreshSkinItem = function refreshSkinItem(item) {
          var _this$findNodeByName$, _this$findNodeByName3;
          var skinId = this.getSkinIdForItem(item);
          var unlocked = MainMenuController.isSkinUnlocked(skinId);
          var equipped = MainMenuController.getSessionState().equippedSkinId === skinId;
          var icon = (_this$findNodeByName$ = (_this$findNodeByName3 = this.findNodeByName(item, 'Icon')) == null ? void 0 : _this$findNodeByName3.getComponent(Sprite)) != null ? _this$findNodeByName$ : item.getComponent(Sprite);
          if (icon) {
            icon.color = unlocked ? Color.WHITE : new Color(105, 105, 105, 255);
            icon.grayscale = !unlocked;
          }
          var lockState = this.findNodeByName(item, 'LockState');
          if (lockState) {
            lockState.active = !unlocked;
          }
          var equippedLabel = this.findNodeByName(item, 'EquippedLabel');
          if (equippedLabel) {
            equippedLabel.active = equipped;
          }
        };
        _proto.getSkinSpriteFrame = function getSkinSpriteFrame(item) {
          var _ref2, _this$findNodeByName$2, _this$findNodeByName4, _item$getComponent;
          return (_ref2 = (_this$findNodeByName$2 = (_this$findNodeByName4 = this.findNodeByName(item, 'Icon')) == null || (_this$findNodeByName4 = _this$findNodeByName4.getComponent(Sprite)) == null ? void 0 : _this$findNodeByName4.spriteFrame) != null ? _this$findNodeByName$2 : (_item$getComponent = item.getComponent(Sprite)) == null ? void 0 : _item$getComponent.spriteFrame) != null ? _ref2 : null;
        };
        _proto.bindSkinItem = function bindSkinItem(item) {
          var _this9 = this;
          var previous = this.skinItemHandlers.get(item);
          if (previous && item.isValid) {
            item.off(Node.EventType.TOUCH_END, previous, this);
          }
          var handler = function handler() {
            _this9.playButtonClickSfx();
            _this9.trySelectSkin(item);
          };
          this.skinItemHandlers.set(item, handler);
          item.on(Node.EventType.TOUCH_END, handler, this);
        };
        _proto.trySelectSkin = function trySelectSkin(item) {
          var skinId = this.getSkinIdForItem(item);
          var cost = this.getSkinCost(item);
          if (!MainMenuController.isSkinUnlocked(skinId)) {
            if (MainMenuController.getFashionCoins() < cost) {
              return;
            }
            this.showSkinUnlockConfirm(item, cost);
            return;
          }
          MainMenuController.equipSkin(skinId, this.getSkinSpriteFrame(item));
          this.preloadMainSkinAnimation(skinId);
          this.refreshSkinShop();
        };
        _proto.refreshCurrentSkin = function refreshCurrentSkin() {
          var _this$node$scene9, _this$findNodeByName5, _this$node$scene10, _this$findNodeByName6;
          var equippedId = MainMenuController.getSessionState().equippedSkinId;
          var currentSkin = this.findNodeByName((_this$node$scene9 = this.node.scene) != null ? _this$node$scene9 : this.node, 'CurrentSkin');
          if (!currentSkin) {
            return;
          }
          var currentHero = (_this$findNodeByName5 = this.findNodeByName(currentSkin, 'Hero')) == null ? void 0 : _this$findNodeByName5.getComponent(Sprite);
          if (!currentHero) {
            return;
          }
          if (equippedId === MainMenuController.defaultSkinId) {
            if (this.defaultHeroSpriteFrame) {
              currentHero.spriteFrame = this.defaultHeroSpriteFrame;
              MainMenuController.equipSkin(MainMenuController.defaultSkinId, this.defaultHeroSpriteFrame);
            }
            currentHero.color = Color.WHITE;
            currentHero.grayscale = false;
            return;
          }
          var equippedItem = this.findNodeByName((_this$node$scene10 = this.node.scene) != null ? _this$node$scene10 : this.node, equippedId);
          var itemIcon = equippedItem ? (_this$findNodeByName6 = this.findNodeByName(equippedItem, 'Icon')) == null ? void 0 : _this$findNodeByName6.getComponent(Sprite) : null;
          if (itemIcon != null && itemIcon.spriteFrame) {
            currentHero.spriteFrame = itemIcon.spriteFrame;
            currentHero.color = Color.WHITE;
            currentHero.grayscale = false;
          }
        };
        _proto.getSkinSortOrder = function getSkinSortOrder(item) {
          var equippedId = MainMenuController.getSessionState().equippedSkinId;
          var skinId = this.getSkinIdForItem(item);
          if (skinId === MainMenuController.defaultSkinId) {
            return 0;
          }
          var unlocked = MainMenuController.isSkinUnlocked(skinId);
          if (unlocked) {
            var equippedOffset = skinId === equippedId ? 0 : 100;
            return 10 + equippedOffset + this.getSkinNumericIndex(item.name);
          }
          return 1000 + this.getSkinNumericIndex(item.name);
        };
        _proto.getSkinCost = function getSkinCost(item) {
          var _this$findNodeByName7, _label$string;
          var label = (_this$findNodeByName7 = this.findNodeByName(item, 'CoinCount')) == null ? void 0 : _this$findNodeByName7.getComponent(Label);
          var parsed = Number((_label$string = label == null ? void 0 : label.string) != null ? _label$string : '0');
          return Number.isFinite(parsed) ? Math.max(0, Math.floor(parsed)) : 0;
        };
        _proto.getSkinNumericIndex = function getSkinNumericIndex(name) {
          var matched = name.match(/^SkinItem(\d+)$/);
          return matched ? Number(matched[1]) : Number.MAX_SAFE_INTEGER;
        };
        _proto.getSkinIdForItem = function getSkinIdForItem(item) {
          return item.name === MainMenuController.defaultSkinItemName ? MainMenuController.defaultSkinId : item.name;
        };
        _proto.hasUnlockedNonDefaultSkin = function hasUnlockedNonDefaultSkin() {
          return MainMenuController.getSessionState().unlockedSkinIds.some(function (skinId) {
            return skinId !== MainMenuController.defaultSkinId;
          });
        };
        _proto.rememberDefaultHeroSprite = function rememberDefaultHeroSprite() {
          var _this$node$scene11, _this$findNodeByName8, _currentHero$spriteFr;
          if (this.defaultHeroSpriteFrame) {
            return;
          }
          var currentSkin = this.findNodeByName((_this$node$scene11 = this.node.scene) != null ? _this$node$scene11 : this.node, 'CurrentSkin');
          if (!currentSkin) {
            return;
          }
          var currentHero = (_this$findNodeByName8 = this.findNodeByName(currentSkin, 'Hero')) == null ? void 0 : _this$findNodeByName8.getComponent(Sprite);
          this.defaultHeroSpriteFrame = (_currentHero$spriteFr = currentHero == null ? void 0 : currentHero.spriteFrame) != null ? _currentHero$spriteFr : null;
          if (this.defaultHeroSpriteFrame && MainMenuController.getEquippedSkinId() === MainMenuController.defaultSkinId) {
            MainMenuController.equipSkin(MainMenuController.defaultSkinId, this.defaultHeroSpriteFrame);
          }
        };
        _proto.prepareDefaultHeroItem = function prepareDefaultHeroItem(item) {
          var _this$findNodeByName$3, _this$findNodeByName9, _this$findNodeByName10;
          if (item.name !== MainMenuController.defaultSkinItemName) {
            return;
          }
          item.active = true;
          MainMenuController.unlockSkin(MainMenuController.defaultSkinId);
          var icon = (_this$findNodeByName$3 = (_this$findNodeByName9 = this.findNodeByName(item, 'Icon')) == null ? void 0 : _this$findNodeByName9.getComponent(Sprite)) != null ? _this$findNodeByName$3 : item.getComponent(Sprite);
          if (icon && this.defaultHeroSpriteFrame) {
            icon.spriteFrame = this.defaultHeroSpriteFrame;
            icon.color = Color.WHITE;
            icon.grayscale = false;
          }
          var costLabel = (_this$findNodeByName10 = this.findNodeByName(item, 'CoinCount')) == null ? void 0 : _this$findNodeByName10.getComponent(Label);
          if (costLabel) {
            costLabel.string = '0';
          }
        };
        _proto.showSkinUnlockConfirm = function showSkinUnlockConfirm(item, cost) {
          var _this$findNodeByName11,
            _this$node$scene12,
            _canvasTransform$cont,
            _canvasTransform$cont2,
            _this$findNodeByName$4,
            _this$findNodeByName12,
            _this10 = this;
          this.closeSkinUnlockConfirm();
          var canvas = (_this$findNodeByName11 = this.findNodeByName((_this$node$scene12 = this.node.scene) != null ? _this$node$scene12 : this.node, 'Canvas')) != null ? _this$findNodeByName11 : this.node;
          var canvasTransform = canvas.getComponent(UITransform);
          var width = (_canvasTransform$cont = canvasTransform == null ? void 0 : canvasTransform.contentSize.width) != null ? _canvasTransform$cont : 720;
          var height = (_canvasTransform$cont2 = canvasTransform == null ? void 0 : canvasTransform.contentSize.height) != null ? _canvasTransform$cont2 : 1280;
          var iconSpriteFrame = (_this$findNodeByName$4 = (_this$findNodeByName12 = this.findNodeByName(item, 'Icon')) == null || (_this$findNodeByName12 = _this$findNodeByName12.getComponent(Sprite)) == null ? void 0 : _this$findNodeByName12.spriteFrame) != null ? _this$findNodeByName$4 : null;
          var root = new Node('SkinUnlockConfirm');
          canvas.addChild(root);
          root.setSiblingIndex(canvas.children.length - 1);
          var rootTransform = root.addComponent(UITransform);
          rootTransform.setContentSize(width, height);
          root.setPosition(Vec3.ZERO);
          var shade = root.addComponent(Graphics);
          shade.fillColor = new Color(0, 0, 0, 145);
          shade.rect(-width * 0.5, -height * 0.5, width, height);
          shade.fill();
          root.addComponent(Button);
          var panel = new Node('Panel');
          root.addChild(panel);
          panel.setPosition(Vec3.ZERO);
          panel.setScale(new Vec3(0.86, 0.86, 1));
          var panelTransform = panel.addComponent(UITransform);
          panelTransform.setContentSize(500, 520);
          var panelGraphics = panel.addComponent(Graphics);
          panelGraphics.fillColor = new Color(89, 57, 33, 255);
          panelGraphics.strokeColor = new Color(255, 224, 140, 255);
          panelGraphics.lineWidth = 5;
          panelGraphics.roundRect(-250, -260, 500, 520, 28);
          panelGraphics.fill();
          panelGraphics.stroke();
          this.createPopupLabel(panel, "\u662F\u5426\u82B1" + cost + "\u4E2A\u670D\u9970\u5E01\u89E3\u9501\u8BE5\u670D\u9970", 0, 202, 30, new Color(255, 246, 213, 255));
          var preview = new Node('Preview');
          panel.addChild(preview);
          preview.setPosition(0, 30, 0);
          var previewTransform = preview.addComponent(UITransform);
          previewTransform.setContentSize(260, 260);
          var previewSprite = preview.addComponent(Sprite);
          previewSprite.sizeMode = Sprite.SizeMode.CUSTOM;
          previewSprite.spriteFrame = iconSpriteFrame;
          previewSprite.color = Color.WHITE;
          previewSprite.grayscale = false;
          var yesButton = this.createPopupButton(panel, '是', -105, -165, new Color(255, 204, 69, 255));
          var noButton = this.createPopupButton(panel, '否', 105, -165, new Color(90, 145, 116, 255));
          yesButton.on(Node.EventType.TOUCH_END, function () {
            _this10.playButtonClickSfx();
            _this10.confirmSkinUnlock(item, cost);
          }, this);
          noButton.on(Node.EventType.TOUCH_END, function () {
            _this10.playButtonClickSfx();
            _this10.closeSkinUnlockConfirm();
          }, this);
          var opacity = root.addComponent(UIOpacity);
          opacity.opacity = 0;
          tween(opacity).to(0.12, {
            opacity: 255
          }).start();
          tween(panel).to(0.14, {
            scale: Vec3.ONE
          }, {
            easing: 'backOut'
          }).start();
          this.activeSkinConfirmPopup = root;
        };
        _proto.confirmSkinUnlock = function confirmSkinUnlock(item, cost) {
          var skinId = this.getSkinIdForItem(item);
          if (!MainMenuController.spendFashionCoins(cost)) {
            this.closeSkinUnlockConfirm();
            return;
          }
          MainMenuController.unlockSkin(skinId);
          MainMenuController.equipSkin(skinId, this.getSkinSpriteFrame(item));
          this.preloadMainSkinAnimation(skinId);
          this.closeSkinUnlockConfirm();
          this.refreshSkinShop();
        };
        _proto.closeSkinUnlockConfirm = function closeSkinUnlockConfirm() {
          var _this$activeSkinConfi;
          if (!((_this$activeSkinConfi = this.activeSkinConfirmPopup) != null && _this$activeSkinConfi.isValid)) {
            this.activeSkinConfirmPopup = null;
            return;
          }
          Tween.stopAllByTarget(this.activeSkinConfirmPopup);
          this.activeSkinConfirmPopup.destroy();
          this.activeSkinConfirmPopup = null;
        };
        _proto.createPopupLabel = function createPopupLabel(parent, text, x, y, fontSize, color) {
          var node = new Node('Label');
          parent.addChild(node);
          node.setPosition(x, y, 0);
          var transform = node.addComponent(UITransform);
          transform.setContentSize(430, 70);
          var label = node.addComponent(Label);
          label.string = text;
          label.fontSize = fontSize;
          label.lineHeight = fontSize + 8;
          label.horizontalAlign = Label.HorizontalAlign.CENTER;
          label.verticalAlign = Label.VerticalAlign.CENTER;
          label.color = color;
          label.enableWrapText = true;
          return label;
        };
        _proto.createPopupButton = function createPopupButton(parent, text, x, y, color) {
          var node = new Node("Button_" + text);
          parent.addChild(node);
          node.setPosition(x, y, 0);
          var transform = node.addComponent(UITransform);
          transform.setContentSize(140, 70);
          var graphics = node.addComponent(Graphics);
          graphics.fillColor = color;
          graphics.strokeColor = new Color(255, 255, 255, 230);
          graphics.lineWidth = 4;
          graphics.roundRect(-70, -35, 140, 70, 18);
          graphics.fill();
          graphics.stroke();
          node.addComponent(Button);
          this.createPopupLabel(node, text, 0, 0, 34, new Color(69, 44, 31, 255));
          return node;
        };
        _proto.findNodeByName = function findNodeByName(root, name) {
          var stack = [root];
          while (stack.length > 0) {
            var current = stack.pop();
            if (current.name === name) {
              return current;
            }
            for (var _iterator7 = _createForOfIteratorHelperLoose(current.children), _step7; !(_step7 = _iterator7()).done;) {
              var child = _step7.value;
              stack.push(child);
            }
          }
          return null;
        };
        _proto.playButtonClickSfx = function playButtonClickSfx() {
          if (this.clickClip) {
            this.ensureAudioSource().playOneShot(this.clickClip, this.clickSfxVolume);
            return;
          }
          this.preloadClickSfx();
        };
        _proto.preloadClickSfx = function preloadClickSfx() {
          var _this11 = this;
          if (this.clickClip) {
            return;
          }
          resources.load(this.musicPath + "/" + this.clickSfxName, AudioClip, function (error, clip) {
            if (error || !clip) {
              return;
            }
            if (!_this11.node.isValid) {
              return;
            }
            _this11.clickClip = clip;
          });
        };
        _proto.setupMainBgm = function setupMainBgm() {
          var enabled = this.readBooleanSetting(this.bgmEnabledStorageKey, true);
          MainMenuController.playSharedBgm(this.musicPath, this.bgmClipName, this.bgmVolume, enabled);
        };
        MainMenuController.ensureSharedBgmSource = function ensureSharedBgmSource() {
          var _MainMenuController$s, _MainMenuController$s2;
          if (!((_MainMenuController$s = MainMenuController.sharedBgmNode) != null && _MainMenuController$s.isValid)) {
            MainMenuController.sharedBgmNode = new Node('SharedBgmSource');
            director.addPersistRootNode(MainMenuController.sharedBgmNode);
            MainMenuController.sharedBgmSource = MainMenuController.sharedBgmNode.addComponent(AudioSource);
            MainMenuController.sharedBgmSource.loop = true;
          }
          if (!((_MainMenuController$s2 = MainMenuController.sharedBgmSource) != null && _MainMenuController$s2.isValid)) {
            var _MainMenuController$s3;
            MainMenuController.sharedBgmSource = (_MainMenuController$s3 = MainMenuController.sharedBgmNode.getComponent(AudioSource)) != null ? _MainMenuController$s3 : MainMenuController.sharedBgmNode.addComponent(AudioSource);
            MainMenuController.sharedBgmSource.loop = true;
          }
          return MainMenuController.sharedBgmSource;
        };
        _proto.readBooleanSetting = function readBooleanSetting(key, fallback) {
          var raw = sys.localStorage.getItem(key);
          if (raw === null) {
            return fallback;
          }
          return raw === '1' || raw === 'true';
        };
        _proto.ensureAudioSource = function ensureAudioSource() {
          if (!this.audioSource) {
            var _this$node$getCompone;
            this.audioSource = (_this$node$getCompone = this.node.getComponent(AudioSource)) != null ? _this$node$getCompone : this.node.addComponent(AudioSource);
            this.audioSource.loop = false;
          }
          return this.audioSource;
        };
        return MainMenuController;
      }(Component), _class3.sessionStateKey = '__blind_path_session_progress__', _class3.defaultSkinId = 'defaultHero', _class3.defaultSkinItemName = 'SkinItem01', _class3.sharedBgmNode = null, _class3.sharedBgmSource = null, _class3.sharedBgmClip = null, _class3.sharedBgmLoading = false, _class3.mainSkinAnimationPath = 'mainSkinAnimations', _class3.skinAnimationClipCache = new Map(), _class3), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "gameButtonName", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'Game';
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "gameLabelName", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'Label';
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "selectButtonName", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'Select';
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "skinButtonName", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'Skin';
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "homeButtonName", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'home';
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "backButtonName", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'Back';
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "selectSceneName", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'Select';
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "skinSceneName", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'Skin';
        }
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "mainSceneName", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'Main';
        }
      }), _descriptor10 = _applyDecoratedDescriptor(_class2.prototype, "maxLevel", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 30;
        }
      }), _descriptor11 = _applyDecoratedDescriptor(_class2.prototype, "musicPath", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'music';
        }
      }), _descriptor12 = _applyDecoratedDescriptor(_class2.prototype, "clickSfxName", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return '点击方块';
        }
      }), _descriptor13 = _applyDecoratedDescriptor(_class2.prototype, "clickSfxVolume", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 1;
        }
      }), _descriptor14 = _applyDecoratedDescriptor(_class2.prototype, "bgmClipName", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'bgm2';
        }
      }), _descriptor15 = _applyDecoratedDescriptor(_class2.prototype, "bgmVolume", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.15;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/PausePanel.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './LinkGameBoard.ts', './PauseSettingSwitch.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createForOfIteratorHelperLoose, cclegacy, _decorator, Node, Button, director, Component, LinkGameBoard, PauseSettingSwitch;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Node = module.Node;
      Button = module.Button;
      director = module.director;
      Component = module.Component;
    }, function (module) {
      LinkGameBoard = module.LinkGameBoard;
    }, function (module) {
      PauseSettingSwitch = module.PauseSettingSwitch;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _dec10, _dec11, _dec12, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _descriptor10, _descriptor11, _descriptor12, _descriptor13;
      cclegacy._RF.push({}, "c2ef4f3YL1FwpRb6PmQTAHi", "PausePanel", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var PausePanel = exports('PausePanel', (_dec = ccclass('PausePanel'), _dec2 = property(Node), _dec3 = property(Node), _dec4 = property(LinkGameBoard), _dec5 = property(Button), _dec6 = property(Button), _dec7 = property(Button), _dec8 = property(Button), _dec9 = property(Button), _dec10 = property(PauseSettingSwitch), _dec11 = property(PauseSettingSwitch), _dec12 = property(PauseSettingSwitch), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(PausePanel, _Component);
        function PausePanel() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "panelRoot", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "panelContentRoot", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "gameBoard", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "openButton", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "closeButton", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "resumeButton", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "restartButton", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "homeButton", _descriptor8, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "soundSwitch", _descriptor9, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "musicSwitch", _descriptor10, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "vibrationSwitch", _descriptor11, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "homeSceneName", _descriptor12, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "hideOnStart", _descriptor13, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = PausePanel.prototype;
        _proto.onLoad = function onLoad() {
          var _this2 = this,
            _this$soundSwitch,
            _this$musicSwitch,
            _this$vibrationSwitch;
          if (!this.panelRoot) {
            this.panelRoot = this.node;
          }
          if (this.node.name === 'PauseBtn' && this.panelRoot === this.node) {
            var scenePanelRoot = this.findPausePanelRoot(this.node.scene);
            if (scenePanelRoot) {
              this.panelRoot = scenePanelRoot;
            }
          }
          if (!this.gameBoard) {
            var _this$node$scene$getC, _this$node$scene;
            this.gameBoard = (_this$node$scene$getC = (_this$node$scene = this.node.scene) == null ? void 0 : _this$node$scene.getComponentInChildren(LinkGameBoard)) != null ? _this$node$scene$getC : null;
          }
          if (!this.restartButton) {
            this.restartButton = this.findButtonByName(this.panelRoot, 'shuffle');
          }
          if (!this.openButton) {
            this.openButton = this.findOpenPauseButton();
          }
          if (!this.closeButton) {
            this.closeButton = this.findButtonByName(this.panelRoot, 'close');
          }
          if (!this.resumeButton) {
            this.resumeButton = this.findButtonByName(this.panelRoot, 'continue');
          }
          if (!this.homeButton) {
            this.homeButton = this.findButtonByName(this.panelRoot, 'home');
          }
          if (!this.musicSwitch) {
            this.musicSwitch = this.findSwitchByNames(this.panelRoot, ['MusicSwitch', 'musicSwitch']);
          }
          if (!this.soundSwitch) {
            this.soundSwitch = this.findSwitchByNames(this.panelRoot, ['SoundSwitch', 'soundSwitch']);
          }
          if (!this.vibrationSwitch) {
            this.vibrationSwitch = this.findSwitchByNames(this.panelRoot, ['VibrationSwitch', 'VabrationSwitch', 'vibrationSwitch']);
          }
          this.bindButton(this.openButton, function () {
            return _this2.openPanel();
          });
          this.bindButton(this.closeButton, function () {
            return _this2.closePanel();
          });
          this.bindButton(this.resumeButton, function () {
            return _this2.closePanel();
          });
          this.bindButton(this.restartButton, function () {
            return _this2.handleRestart();
          });
          this.bindButton(this.homeButton, function () {
            return _this2.handleHome();
          });
          (_this$soundSwitch = this.soundSwitch) == null || _this$soundSwitch.bind(function (enabled) {
            var _this2$gameBoard, _this2$gameBoard2;
            (_this2$gameBoard = _this2.gameBoard) == null || _this2$gameBoard.playUiClickSfx();
            (_this2$gameBoard2 = _this2.gameBoard) == null || _this2$gameBoard2.setSfxEnabled(enabled);
          });
          (_this$musicSwitch = this.musicSwitch) == null || _this$musicSwitch.bind(function (enabled) {
            var _this2$gameBoard3, _this2$gameBoard4;
            (_this2$gameBoard3 = _this2.gameBoard) == null || _this2$gameBoard3.playUiClickSfx();
            (_this2$gameBoard4 = _this2.gameBoard) == null || _this2$gameBoard4.setBgmEnabled(enabled);
          });
          (_this$vibrationSwitch = this.vibrationSwitch) == null || _this$vibrationSwitch.bind(function (enabled) {
            var _this2$gameBoard5, _this2$gameBoard6;
            (_this2$gameBoard5 = _this2.gameBoard) == null || _this2$gameBoard5.playUiClickSfx();
            (_this2$gameBoard6 = _this2.gameBoard) == null || _this2$gameBoard6.setVibrationEnabled(enabled);
            if (enabled) {
              var _this2$gameBoard7;
              (_this2$gameBoard7 = _this2.gameBoard) == null || _this2$gameBoard7.triggerVibration(18);
            }
          });
          var toggledRoot = this.getPanelVisibilityRoot();
          if (this.hideOnStart) {
            toggledRoot && (toggledRoot.active = false);
          } else {
            this.syncSwitchState();
            toggledRoot && (toggledRoot.active = true);
          }
        };
        _proto.openPanel = function openPanel() {
          var _this$gameBoard;
          this.syncSwitchState();
          var toggledRoot = this.getPanelVisibilityRoot();
          toggledRoot && (toggledRoot.active = true);
          (_this$gameBoard = this.gameBoard) == null || _this$gameBoard.setPaused(true);
        };
        _proto.closePanel = function closePanel() {
          var _this$gameBoard2;
          (_this$gameBoard2 = this.gameBoard) == null || _this$gameBoard2.setPaused(false);
          var toggledRoot = this.getPanelVisibilityRoot();
          toggledRoot && (toggledRoot.active = false);
        };
        _proto.togglePanel = function togglePanel() {
          var _this$panelRoot;
          if ((_this$panelRoot = this.panelRoot) != null && _this$panelRoot.active) {
            this.closePanel();
            return;
          }
          this.openPanel();
        };
        _proto.syncSwitchState = function syncSwitchState() {
          var _this$soundSwitch2, _this$gameBoard$isSfx, _this$gameBoard3, _this$musicSwitch2, _this$gameBoard$isBgm, _this$gameBoard4, _this$vibrationSwitch2, _this$gameBoard$isVib, _this$gameBoard5;
          (_this$soundSwitch2 = this.soundSwitch) == null || _this$soundSwitch2.setValue((_this$gameBoard$isSfx = (_this$gameBoard3 = this.gameBoard) == null ? void 0 : _this$gameBoard3.isSfxEnabled()) != null ? _this$gameBoard$isSfx : true, true, false);
          (_this$musicSwitch2 = this.musicSwitch) == null || _this$musicSwitch2.setValue((_this$gameBoard$isBgm = (_this$gameBoard4 = this.gameBoard) == null ? void 0 : _this$gameBoard4.isBgmEnabled()) != null ? _this$gameBoard$isBgm : true, true, false);
          (_this$vibrationSwitch2 = this.vibrationSwitch) == null || _this$vibrationSwitch2.setValue((_this$gameBoard$isVib = (_this$gameBoard5 = this.gameBoard) == null ? void 0 : _this$gameBoard5.isVibrationEnabled()) != null ? _this$gameBoard$isVib : true, true, false);
        };
        _proto.handleHome = function handleHome() {
          var _this$gameBoard6;
          (_this$gameBoard6 = this.gameBoard) == null || _this$gameBoard6.setPaused(false);
          var fallbackSceneName = 'Main';
          var trimmed = this.homeSceneName.trim();
          var normalized = trimmed.endsWith('.scene') ? trimmed.slice(0, trimmed.length - '.scene'.length) : trimmed;
          var targetScene = normalized || fallbackSceneName;
          if (!normalized) {
            console.warn('[PausePanel] homeSceneName is empty. Fallback to Main.');
          }
          director.loadScene(targetScene);
        };
        _proto.handleRestart = function handleRestart() {
          var _this$gameBoard7;
          this.closePanel();
          (_this$gameBoard7 = this.gameBoard) == null || _this$gameBoard7.restartBoard();
        };
        _proto.bindButton = function bindButton(button, handler) {
          var _this3 = this;
          var buttonNode = button == null ? void 0 : button.node;
          if (!buttonNode) {
            return;
          }
          buttonNode.off(Node.EventType.TOUCH_END);
          buttonNode.on(Node.EventType.TOUCH_END, function () {
            var _this3$gameBoard;
            (_this3$gameBoard = _this3.gameBoard) == null || _this3$gameBoard.playUiClickSfx();
            handler();
          }, this);
        };
        _proto.findButtonByName = function findButtonByName(root, name) {
          if (!root) {
            return null;
          }
          var stack = [root];
          while (stack.length > 0) {
            var current = stack.pop();
            if (current.name === name) {
              return current.getComponent(Button);
            }
            for (var _iterator = _createForOfIteratorHelperLoose(current.children), _step; !(_step = _iterator()).done;) {
              var child = _step.value;
              stack.push(child);
            }
          }
          return null;
        };
        _proto.findSwitchByNames = function findSwitchByNames(root, names) {
          for (var _iterator2 = _createForOfIteratorHelperLoose(names), _step2; !(_step2 = _iterator2()).done;) {
            var _node$getComponent;
            var name = _step2.value;
            var node = this.findNodeByName(root, name);
            var settingSwitch = (_node$getComponent = node == null ? void 0 : node.getComponent(PauseSettingSwitch)) != null ? _node$getComponent : null;
            if (settingSwitch) {
              return settingSwitch;
            }
          }
          return null;
        };
        _proto.findOpenPauseButton = function findOpenPauseButton() {
          var scene = this.node.scene;
          if (!scene) {
            return null;
          }
          var candidates = ['PauseBtn', 'pauseBtn', 'pause', 'Pause', 'BtnPause', 'btnPause'];
          for (var _i = 0, _candidates = candidates; _i < _candidates.length; _i++) {
            var name = _candidates[_i];
            var node = this.findNodeByName(scene, name);
            if (!node) {
              continue;
            }
            var button = node.getComponent(Button);
            if (button) {
              return button;
            }
          }

          // fallback: first button whose name contains "pause" and is outside panel
          var stack = [scene];
          while (stack.length > 0) {
            var _this$panelRoot2;
            var current = stack.pop();
            if (!this.isDescendantOf(current, (_this$panelRoot2 = this.panelRoot) != null ? _this$panelRoot2 : this.node) && current.name.toLowerCase().includes('pause')) {
              var _button = current.getComponent(Button);
              if (_button) {
                return _button;
              }
            }
            for (var _iterator3 = _createForOfIteratorHelperLoose(current.children), _step3; !(_step3 = _iterator3()).done;) {
              var child = _step3.value;
              stack.push(child);
            }
          }
          return null;
        };
        _proto.findNodeByName = function findNodeByName(root, name) {
          if (!root) {
            return null;
          }
          var stack = [root];
          while (stack.length > 0) {
            var current = stack.pop();
            if (current.name === name) {
              return current;
            }
            for (var _iterator4 = _createForOfIteratorHelperLoose(current.children), _step4; !(_step4 = _iterator4()).done;) {
              var child = _step4.value;
              stack.push(child);
            }
          }
          return null;
        };
        _proto.findPausePanelRoot = function findPausePanelRoot(root) {
          if (!root) {
            return null;
          }
          var stack = [root];
          while (stack.length > 0) {
            var current = stack.pop();
            if (current.name === 'Pause' && current.children.some(function (child) {
              return child.name === 'Pausebg';
            })) {
              return current;
            }
            for (var _iterator5 = _createForOfIteratorHelperLoose(current.children), _step5; !(_step5 = _iterator5()).done;) {
              var child = _step5.value;
              stack.push(child);
            }
          }
          return null;
        };
        _proto.getPanelVisibilityRoot = function getPanelVisibilityRoot() {
          var _this$panelContentRoo, _this$panelRoot3, _this$openButton$node, _this$openButton;
          if ((_this$panelContentRoo = this.panelContentRoot) != null && _this$panelContentRoo.isValid) {
            return this.panelContentRoot;
          }
          if (!((_this$panelRoot3 = this.panelRoot) != null && _this$panelRoot3.isValid)) {
            return this.panelRoot;
          }
          var openNode = (_this$openButton$node = (_this$openButton = this.openButton) == null ? void 0 : _this$openButton.node) != null ? _this$openButton$node : null;
          if (openNode && this.isDescendantOf(openNode, this.panelRoot)) {
            var candidates = ['Panel', 'PausePanel', 'Window', 'Content'];
            for (var _i2 = 0, _candidates2 = candidates; _i2 < _candidates2.length; _i2++) {
              var name = _candidates2[_i2];
              var node = this.findNodeByName(this.panelRoot, name);
              if (node && node !== openNode) {
                return node;
              }
            }

            // If we cannot detect a dedicated content root, keep the root visible
            // so the open button is never hidden in preview/runtime.
            return null;
          }
          return this.panelRoot;
        };
        _proto.isDescendantOf = function isDescendantOf(node, ancestor) {
          var current = node;
          while (current) {
            if (current === ancestor) {
              return true;
            }
            current = current.parent;
          }
          return false;
        };
        return PausePanel;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "panelRoot", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "panelContentRoot", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "gameBoard", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "openButton", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "closeButton", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "resumeButton", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "restartButton", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "homeButton", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "soundSwitch", [_dec10], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor10 = _applyDecoratedDescriptor(_class2.prototype, "musicSwitch", [_dec11], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor11 = _applyDecoratedDescriptor(_class2.prototype, "vibrationSwitch", [_dec12], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor12 = _applyDecoratedDescriptor(_class2.prototype, "homeSceneName", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'Main';
        }
      }), _descriptor13 = _applyDecoratedDescriptor(_class2.prototype, "hideOnStart", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return true;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/PauseSettingSwitch.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Node, Sprite, Color, Tween, Vec3, tween, Component;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Node = module.Node;
      Sprite = module.Sprite;
      Color = module.Color;
      Tween = module.Tween;
      Vec3 = module.Vec3;
      tween = module.tween;
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7;
      cclegacy._RF.push({}, "c477eSyFxdHM5lA8b9Jk9bZ", "PauseSettingSwitch", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var PauseSettingSwitch = exports('PauseSettingSwitch', (_dec = ccclass('PauseSettingSwitch'), _dec2 = property(Node), _dec3 = property(Sprite), _dec4 = property(Color), _dec5 = property(Color), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(PauseSettingSwitch, _Component);
        function PauseSettingSwitch() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "knob", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "trackSprite", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "onPositionX", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "offPositionX", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "animationDuration", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "onColor", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "offColor", _descriptor7, _assertThisInitialized(_this));
          _this.value = true;
          _this.onChanged = null;
          return _this;
        }
        var _proto = PauseSettingSwitch.prototype;
        _proto.onLoad = function onLoad() {
          var _this$node;
          if (!((_this$node = this.node) != null && _this$node.isValid)) {
            return;
          }
          this.node.off(Node.EventType.TOUCH_END, this.handleTouchEnd, this);
          this.node.on(Node.EventType.TOUCH_END, this.handleTouchEnd, this);
        };
        _proto.onDestroy = function onDestroy() {
          var _this$node2;
          if (!((_this$node2 = this.node) != null && _this$node2.isValid)) {
            return;
          }
          this.node.off(Node.EventType.TOUCH_END, this.handleTouchEnd, this);
        };
        _proto.bind = function bind(handler) {
          this.onChanged = handler;
        };
        _proto.getValue = function getValue() {
          return this.value;
        };
        _proto.setValue = function setValue(value, immediate, notify) {
          if (immediate === void 0) {
            immediate = false;
          }
          if (notify === void 0) {
            notify = false;
          }
          this.value = value;
          this.refreshVisual(immediate);
          if (notify) {
            var _this$onChanged;
            (_this$onChanged = this.onChanged) == null || _this$onChanged.call(this, this.value);
          }
        };
        _proto.toggle = function toggle(notify) {
          if (notify === void 0) {
            notify = true;
          }
          this.setValue(!this.value, false, notify);
        };
        _proto.handleTouchEnd = function handleTouchEnd() {
          this.toggle(true);
        };
        _proto.refreshVisual = function refreshVisual(immediate) {
          if (this.trackSprite) {
            this.trackSprite.color = this.value ? this.onColor : this.offColor;
          }
          if (!this.knob) {
            return;
          }
          Tween.stopAllByTarget(this.knob);
          var target = new Vec3(this.value ? this.onPositionX : this.offPositionX, this.knob.position.y, this.knob.position.z);
          if (immediate) {
            this.knob.setPosition(target);
            return;
          }
          tween(this.knob).to(this.animationDuration, {
            position: target
          }, {
            easing: 'quadOut'
          }).start();
        };
        return PauseSettingSwitch;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "knob", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "trackSprite", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "onPositionX", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 22;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "offPositionX", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return -22;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "animationDuration", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.12;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "onColor", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return new Color(255, 204, 68, 255);
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "offColor", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return new Color(126, 110, 90, 255);
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

(function(r) {
  r('virtual:///prerequisite-imports/main', 'chunks:///_virtual/main'); 
})(function(mid, cid) {
    System.register(mid, [cid], function (_export, _context) {
    return {
        setters: [function(_m) {
            var _exportObj = {};

            for (var _key in _m) {
              if (_key !== "default" && _key !== "__esModule") _exportObj[_key] = _m[_key];
            }
      
            _export(_exportObj);
        }],
        execute: function () { }
    };
    });
});