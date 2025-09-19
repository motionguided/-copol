(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory(require("phaser"));
	else if(typeof define === 'function' && define.amd)
		define(["phaser"], factory);
	else if(typeof exports === 'object')
		exports["VolcanoGame"] = factory(require("phaser"));
	else
		root["VolcanoGame"] = factory(root["Phaser"]);
})(this, (__WEBPACK_EXTERNAL_MODULE__820__) => {
return /******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ 820:
/***/ ((module) => {

module.exports = __WEBPACK_EXTERNAL_MODULE__820__;

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry need to be wrapped in an IIFE because it need to be isolated against other modules in the chunk.
(() => {

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ src_VolcanoGame)
});

// UNUSED EXPORTS: VolcanoGame

// EXTERNAL MODULE: external {"commonjs":"phaser","commonjs2":"phaser","amd":"phaser","root":"Phaser"}
var external_commonjs_phaser_commonjs2_phaser_amd_phaser_root_Phaser_ = __webpack_require__(820);
var external_commonjs_phaser_commonjs2_phaser_amd_phaser_root_Phaser_default = /*#__PURE__*/__webpack_require__.n(external_commonjs_phaser_commonjs2_phaser_amd_phaser_root_Phaser_);
;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-base/out/ActionTargetComp.js
// You can write more code here
/* END-USER-IMPORTS */
class ActionTargetComp {
    constructor(gameObject) {
        this.gameObject = gameObject;
        gameObject["__ActionTargetComp"] = this;
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    static getComponent(gameObject) {
        return gameObject["__ActionTargetComp"];
    }
    gameObject;
    target = "GAME_OBJECT";
    targetName = "";
    /* START-USER-CODE */
    static getTargetGameObject(scriptNode, args) {
        const comp = ActionTargetComp.getComponent(scriptNode);
        if (comp) {
            switch (comp.target) {
                case "GAME_OBJECT":
                    return scriptNode.gameObject;
                case "ARG_1":
                    return args[0];
                case "ARG_2":
                    return args[1];
                case "ARG_3":
                    return args[2];
                case "ARG_4":
                    return args[3];
                case "ARG_5":
                    return args[4];
                case "ARG_6":
                    return args[5];
                case "ARG_7":
                    return args[6];
                case "ARG_8":
                    return args[7];
            }
        }
        return scriptNode.gameObject;
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-base/out/ScriptNode.js

class ScriptNode {
    _scene;
    _gameObject;
    _parent;
    _children;
    constructor(parent) {
        this._parent = parent;
        if (parent instanceof ScriptNode) {
            this._scene = parent.scene;
            this._gameObject = parent.gameObject;
            parent.add(this);
        }
        else if (parent instanceof Phaser.GameObjects.GameObject) {
            this._scene = parent.scene;
            this._gameObject = parent;
        }
        else {
            this._scene = parent;
        }
        const listenAwake = this.awake !== ScriptNode.prototype.awake;
        const listenStart = this.start !== ScriptNode.prototype.start;
        const listenUpdate = this.update !== ScriptNode.prototype.update;
        const listenDestroy = this.destroy !== ScriptNode.prototype.destroy;
        if (listenAwake) {
            this.scene.events.once("scene-awake", this.awake, this);
        }
        if (listenStart) {
            this.scene.events.once(Phaser.Scenes.Events.UPDATE, this.start, this);
        }
        if (listenUpdate) {
            this.scene.events.on(Phaser.Scenes.Events.UPDATE, this.update, this);
        }
        if (listenAwake || listenStart || listenUpdate || listenDestroy) {
            const destroyCallback = () => {
                this.scene.events.off("scene-awake", this.awake, this);
                this.scene.events.off(Phaser.Scenes.Events.UPDATE, this.start, this);
                this.scene.events.off(Phaser.Scenes.Events.UPDATE, this.update, this);
                if (listenDestroy) {
                    this.destroy();
                }
            };
            if (this.gameObject) {
                this.gameObject.on(Phaser.GameObjects.Events.DESTROY, destroyCallback);
            }
            else {
                this.scene.events.on(Phaser.Scenes.Events.SHUTDOWN, destroyCallback);
            }
        }
    }
    getActionTargetObject(args) {
        const target = ActionTargetComp.getTargetGameObject(this, args);
        return target;
    }
    get scene() {
        return this._scene;
    }
    get gameObject() {
        return this._gameObject;
    }
    get parent() {
        return this._parent;
    }
    get children() {
        if (!this._children) {
            this._children = [];
        }
        return this._children;
    }
    add(child) {
        this.children.push(child);
    }
    executeChildren(...args) {
        if (this._children) {
            for (const child of this._children) {
                child.execute(...args);
            }
        }
    }
    execute(...args) {
        // override this on executable nodes
    }
    awake() {
        // override this
    }
    start() {
        // override this
    }
    update() {
        // override this
    }
    destroy() {
        // override this
    }
}

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/core/OnEventScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class OnEventScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        /* END-USER-CTR-CODE */
    }
    eventName = "";
    eventEmitter = "gameObject";
    once = false;
    /* START-USER-CODE */
    awake() {
        let emitter;
        switch (this.eventEmitter) {
            case "game.events":
                emitter = this.scene.game.events;
                break;
            case "scene.events":
                emitter = this.scene.events;
                break;
            case "scene.loader":
                emitter = this.scene.load;
                break;
            case "scene.input":
                emitter = this.scene.input;
                break;
            case "scene.input.keyboard":
                emitter = this.scene.input.keyboard;
                break;
            case "scene.anims":
                emitter = this.scene.anims;
                break;
            case "scene.physics.world":
                emitter = this.scene.physics.world;
                break;
            case "gameObject":
                emitter = this.gameObject;
                break;
        }
        if (emitter) {
            if (this.once) {
                emitter.once(this.eventName, this.executeChildren, this);
            }
            else {
                emitter.on(this.eventName, this.executeChildren, this);
            }
            switch (this.eventEmitter) {
                case "scene.anims":
                case "scene.events":
                case "scene.input":
                case "scene.input.keyboard":
                case "scene.loader":
                case "scene.physics.world":
                    this.scene.events.on(Phaser.Scenes.Events.SHUTDOWN, () => {
                        emitter?.off(this.eventName, this.executeChildren, this);
                    });
                    break;
            }
            // If it is attached to a game object
            // and the emitter isn't the game object
            // then remove the listener
            if (this.gameObject && this.eventEmitter !== "gameObject") {
                this.gameObject.once(Phaser.GameObjects.Events.DESTROY, () => {
                    emitter?.off(this.eventName, this.executeChildren, this);
                });
            }
        }
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/arcade/OnWorldBoundsCollideEventScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class OnWorldBoundsCollideEventScript extends OnEventScript {
    constructor(parent) {
        super(parent);
        // this (prefab fields)
        this.eventName = Phaser.Physics.Arcade.Events.WORLD_BOUNDS;
        this.eventEmitter = "scene.physics.world";
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    up = true;
    down = true;
    left = true;
    right = true;
    /* START-USER-CODE */
    executeChildren(body, up, down, left, right) {
        if (up && this.up || down && this.down || left && this.left || right && this.right) {
            super.executeChildren(body, up, down, left, right);
        }
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/arcade/SetVelocityActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class SetVelocityActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    velocityX = 0;
    velocityY = 0;
    /* START-USER-CODE */
    execute(...args) {
        const obj = this.getActionTargetObject(args);
        obj.body.setVelocity(this.velocityX, this.velocityY);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/arcade/SetVelocityXActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class SetVelocityXActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    velocityX = 0;
    /* START-USER-CODE */
    execute(...args) {
        const obj = this.getActionTargetObject(args);
        obj.body.velocity.x = this.velocityX;
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/arcade/SetVelocityYActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class SetVelocityYActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    velocityY = 0;
    /* START-USER-CODE */
    execute(...args) {
        const obj = this.getActionTargetObject(args);
        obj.body.setVelocityY(this.velocityY);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/arcade/GetGameObjectFromBodyActionScript.js
// You can write more code here
/* START OF COMPILED CODE */


/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class GetGameObjectFromBodyActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        // this (components)
        const thisActionTargetComp = new ActionTargetComp(this);
        thisActionTargetComp.target = "ARG_1";
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    /* START-USER-CODE */
    execute(...args) {
        const obj = this.getActionTargetObject(args);
        let result;
        if (obj instanceof Phaser.GameObjects.GameObject) {
            result = obj;
        }
        else if (obj instanceof Phaser.Physics.Arcade.Body) {
            result = obj.gameObject;
        }
        if (result) {
            this.executeChildren(result);
        }
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/core/ExecChildrenActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class ExecChildrenActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    /* START-USER-CODE */
    execute(...args) {
        this.executeChildren(...args);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/arcade/IfBodyTouchingScript.js
// You can write more code here
/* START OF COMPILED CODE */


/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class IfBodyTouchingScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        // elseActions
        const elseActions = new ExecChildrenActionScript(this);
        // thenActions
        const thenActions = new ExecChildrenActionScript(this);
        this.elseActions = elseActions;
        this.thenActions = thenActions;
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    elseActions;
    thenActions;
    left = false;
    right = false;
    up = false;
    down = false;
    /* START-USER-CODE */
    execute(...args) {
        const obj = this.getActionTargetObject(args);
        const { left, right, up, down } = obj.body.touching;
        if (this.left && left
            || this.right && right
            || this.up && up
            || this.down && down) {
            this.thenActions.executeChildren(...args);
        }
        else {
            this.elseActions.executeChildren(...args);
        }
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/arcade/MakeObjectColliderActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class MakeObjectColliderActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    collideWith;
    overlapOnly = false;
    /* START-USER-CODE */
    execute(...args) {
        if (this.collideWith) {
            const actionObj = this.getActionTargetObject(args);
            const obj1 = this.getCollidingObject(actionObj);
            const obj2 = this.getCollidingObject(this.collideWith);
            if (this.overlapOnly) {
                this.scene.physics.add.overlap(obj1, obj2, this.onCollide, undefined, this);
            }
            else {
                this.scene.physics.add.collider(obj1, obj2, this.onCollide, undefined, this);
            }
        }
    }
    onCollide(obj1, obj2) {
        this.executeChildren(obj1, obj2);
    }
    getCollidingObject(obj) {
        if (obj instanceof Phaser.GameObjects.Container
            || obj instanceof Phaser.GameObjects.Layer) {
            obj = obj.list;
        }
        return obj;
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/arcade/SetBodyEnableActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class SetBodyEnableActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    enable = false;
    /* START-USER-CODE */
    execute(...args) {
        const obj = this.getActionTargetObject(args);
        obj.body.setEnable(this.enable);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/arcade/StartFlipWithVelocityAction.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class StartFlipWithVelocityAction extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    flipH = false;
    flipV = false;
    facingLeft = false;
    facingTop = false;
    /* START-USER-CODE */
    _flipping = false;
    _targetObject;
    execute(...args) {
        this._targetObject = this.getActionTargetObject(args);
        this._flipping = true;
    }
    update() {
        if (!this._targetObject || !this._flipping || !this._targetObject.body) {
            return;
        }
        const { x, y } = this._targetObject.body.velocity;
        if (this.flipH && x !== 0) {
            if (this.facingLeft) {
                this._targetObject.flipX = x > 0;
            }
            else {
                this._targetObject.flipX = x < 0;
            }
        }
        if (this.flipV && y !== 0) {
            if (this.facingTop) {
                this._targetObject.flipY = y > 0;
            }
            else {
                this._targetObject.flipY = y < 0;
            }
        }
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/arcade/StartFollowPointerActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class StartFollowPointerActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    speed = 60;
    maxTime = 0;
    /* START-USER-CODE */
    _following = false;
    _targetObject;
    execute(...args) {
        this._following = true;
        this._targetObject = this.getActionTargetObject(args);
    }
    update() {
        if (!this._following || !this._targetObject) {
            return;
        }
        const pointer = this.scene.input.activePointer;
        this.scene.physics.moveTo(this._targetObject, pointer.x, pointer.y, this.speed, this.maxTime);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/audio/AudioPauseAllActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class AudioPauseAllActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    /* START-USER-CODE */
    execute(...args) {
        this.scene.sound.pauseAll();
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/audio/AudioLoopConfigComp.js
// You can write more code here
/* START OF COMPILED CODE */
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class AudioLoopConfigComp {
    constructor(gameObject) {
        this.gameObject = gameObject;
        gameObject["__AudioLoopConfigComp"] = this;
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    static getComponent(gameObject) {
        return gameObject["__AudioLoopConfigComp"];
    }
    gameObject;
    loop = true;
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/audio/AudioVolumeConfigComp.js
// You can write more code here
/* START OF COMPILED CODE */
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class AudioVolumeConfigComp {
    constructor(gameObject) {
        this.gameObject = gameObject;
        gameObject["__AudioVolumeConfigComp"] = this;
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    static getComponent(gameObject) {
        return gameObject["__AudioVolumeConfigComp"];
    }
    gameObject;
    volume = 1;
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/audio/PlaySoundActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */


/* END-USER-IMPORTS */
class PlaySoundActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    audioKey = "";
    /* START-USER-CODE */
    execute(...args) {
        const config = {};
        const loopConfig = AudioLoopConfigComp.getComponent(this);
        if (loopConfig) {
            config.loop = loopConfig.loop;
        }
        const volumeConfig = AudioVolumeConfigComp.getComponent(this);
        if (volumeConfig) {
            config.volume = volumeConfig.volume;
        }
        this.scene.sound.play(this.audioKey, config);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/audio/ResumeAllAudioActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class ResumeAllAudioActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    /* START-USER-CODE */
    execute(...args) {
        this.scene.sound.resumeAll();
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/audio/StopAllSoundsActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class StopAllSoundsActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    /* START-USER-CODE */
    execute(...args) {
        this.scene.sound.stopAll();
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/audio/StopSoundActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class StopSoundActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    audioKey = "";
    /* START-USER-CODE */
    execute(...args) {
        this.scene.sound.stopByKey(this.audioKey);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/camera/CameraStartFollowActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class CameraStartFollowActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    roundPixels = false;
    lerpX = 1;
    lerpY = 1;
    offsetX = 0;
    offsetY = 0;
    /* START-USER-CODE */
    execute(...args) {
        const obj = this.getActionTargetObject(args);
        const camera = this.scene.cameras.main;
        camera.startFollow(obj, this.roundPixels, this.lerpX, this.lerpY, this.offsetX, this.offsetY);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/camera/CameraStopFollowActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class CameraStopFollowActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    /* START-USER-CODE */
    execute(...args) {
        const camera = this.scene.cameras.main;
        camera.stopFollow();
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/animations/DurationConfigComp.js
// You can write more code here
/* START OF COMPILED CODE */
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class DurationConfigComp {
    constructor(gameObject) {
        this.gameObject = gameObject;
        gameObject["__DurationConfigComp"] = this;
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    static getComponent(gameObject) {
        return gameObject["__DurationConfigComp"];
    }
    gameObject;
    duration = 250;
    /* START-USER-CODE */
    static getDuration(obj, defaultValue) {
        const comp = DurationConfigComp.getComponent(obj);
        if (comp) {
            return comp.duration;
        }
        return defaultValue;
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/camera/FadeCameraActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */

/* END-USER-IMPORTS */
class FadeCameraActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    fadeDirection = "FadeIn";
    color = "#000000";
    /* START-USER-CODE */
    static getColor(colorName) {
        if (colorName.startsWith("#")) {
            colorName = colorName.substring(0, 7);
        }
        const color = Phaser.Display.Color.ValueToColor(colorName);
        return color;
    }
    execute(...args) {
        const camera = this.scene.cameras.main;
        const duration = DurationConfigComp.getDuration(this, 1000);
        const { red, green, blue } = FadeCameraActionScript.getColor(this.color);
        if (this.fadeDirection === "FadeIn") {
            camera.once(Phaser.Cameras.Scene2D.Events.FADE_IN_COMPLETE, () => this.executeChildren(...args));
            camera.fadeIn(duration, red, green, blue);
        }
        else {
            camera.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, () => this.executeChildren(...args));
            camera.fadeOut(duration, red, green, blue);
        }
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/camera/FlashCameraActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */


/* END-USER-IMPORTS */
class FlashCameraActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    color = "#000000";
    /* START-USER-CODE */
    execute(...args) {
        const camera = this.scene.cameras.main;
        const duration = DurationConfigComp.getDuration(this, 250);
        const { red, green, blue } = FadeCameraActionScript.getColor(this.color);
        camera.once(Phaser.Cameras.Scene2D.Events.FLASH_COMPLETE, () => {
            this.executeChildren(...args);
        });
        camera.flash(duration, red, green, blue);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/camera/ShakeCameraActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */

/* END-USER-IMPORTS */
class ShakeCameraActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    intensity = 0.05;
    force = false;
    /* START-USER-CODE */
    execute(...args) {
        const camera = this.scene.cameras.main;
        const duration = DurationConfigComp.getDuration(this, 1000);
        camera.once(Phaser.Cameras.Scene2D.Events.SHAKE_COMPLETE, () => this.executeChildren(...args));
        camera.shake(duration, this.intensity, this.force);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/animations/EaseConfigComp.js
// You can write more code here
/* START OF COMPILED CODE */
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class EaseConfigComp {
    constructor(gameObject) {
        this.gameObject = gameObject;
        gameObject["__EaseConfigComp"] = this;
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    static getComponent(gameObject) {
        return gameObject["__EaseConfigComp"];
    }
    gameObject;
    ease = "Linear";
    /* START-USER-CODE */
    static getEase(obj, defaultValue) {
        const comp = EaseConfigComp.getComponent(obj);
        if (comp) {
            return comp.ease;
        }
        return defaultValue;
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/camera/ZoomCameraActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */


/* END-USER-IMPORTS */
class ZoomCameraActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    zoom = 0.8;
    /* START-USER-CODE */
    execute(...args) {
        const camera = this.scene.cameras.main;
        const duration = DurationConfigComp.getDuration(this, 1000);
        const ease = EaseConfigComp.getEase(this, "Linear");
        camera.zoomTo(this.zoom, duration, ease);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/core/AlertActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class AlertActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    message = "";
    /* START-USER-CODE */
    execute(...args) {
        alert(this.message);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/core/CallbackActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class CallbackActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    callback;
    /* START-USER-CODE */
    execute(...args) {
        if (this.callback) {
            this.callback(...args);
        }
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/core/ConsoleLogActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class ConsoleLogActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    message = "";
    /* START-USER-CODE */
    execute(...args) {
        console.log(this.message);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/core/DestroyActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class DestroyActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    /* START-USER-CODE */
    execute(...args) {
        const obj = this.getActionTargetObject(args);
        obj?.destroy();
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/core/EmitEventActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class EmitEventActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    eventName = "";
    eventEmitter = "gameObject";
    /* START-USER-CODE */
    execute(...args) {
        let emitter;
        switch (this.eventEmitter) {
            case "game.events":
                emitter = this.scene.game.events;
                break;
            case "scene.events":
                emitter = this.scene.events;
                break;
            case "scene.loader":
                emitter = this.scene.load;
                break;
            case "scene.input":
                emitter = this.scene.input;
                break;
            case "scene.input.keyboard":
                emitter = this.scene.input.keyboard;
                break;
            case "scene.anims":
                emitter = this.scene.anims;
                break;
            case "gameObject":
                emitter = this.gameObject;
                break;
        }
        if (emitter) {
            emitter.emit(this.eventName, ...args);
        }
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/core/ExecActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class ExecActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    targetAction;
    /* START-USER-CODE */
    execute(...args) {
        if (this.targetAction) {
            this.targetAction.execute(...args);
        }
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/core/OnAwakeScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class OnAwakeScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        this.scene.events.once("scene-awake", () => {
            this.executeChildren();
        });
        /* END-USER-CTR-CODE */
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/core/OnPointerDownScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class OnPointerDownScript extends OnEventScript {
    constructor(parent) {
        super(parent);
        // this (prefab fields)
        this.eventName = "pointerdown";
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    /* START-USER-CODE */
    awake() {
        if (!this.gameObject) {
            return;
        }
        if (!this.gameObject.input) {
            this.gameObject.setInteractive();
        }
        super.awake();
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/core/RootScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class RootScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    key = "scripts";
    /* START-USER-CODE */
    /**
     * Gets the RootScript object set into the game object.
     * It lookups the script node in using the `key` parameter as attribute of the game object.
     *
     * @param gameObject The game object where the root script is set.
     * @param key The key used to set root script into the game object. It is `"scripts"` by default.
     * @returns The root script.
     */
    static getRoot(gameObject, key = "scripts") {
        return gameObject[`RootScript__${key}`];
    }
    /**
     * Gets the children of the root script registered in the given game object, using the given key.
     *
     * @param gameObject The game object containing the root script.
     * @param key The key used to register the root script in the game object.
     * @returns The chidlren of the root script.
     */
    static getChildren(gameObject, key = "scripts") {
        const root = this.getRoot(gameObject, key);
        if (root) {
            return root.children;
        }
        return [];
    }
    /**
     * Gets the root script associated to the game object, using the given key.
     *
     * @param gameObject The game object where the root script is set.
     * @param key The key used for registering the root script in the game object.
     * @returns The root script.
     */
    static hasRoot(gameObject, key = "scripts") {
        const script = this.getRoot(gameObject, key);
        return script !== undefined;
    }
    awake() {
        this.gameObject[`RootScript__${this.key}`] = this;
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/core/SpriteScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class SpriteScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    /* START-USER-CODE */
    get gameObject() {
        return super.gameObject;
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/core/StartSceneActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class StartSceneActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    sceneKey = "";
    /* START-USER-CODE */
    execute(...args) {
        this.scene.scene.start(this.sceneKey, ...args);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/core/AddToParentActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class AddToParentActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    parentContainer;
    /* START-USER-CODE */
    execute(...args) {
        const obj = this.getActionTargetObject(args);
        this.parentContainer.add(obj);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/core/ExecRandomActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class ExecRandomActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    /* START-USER-CODE */
    execute(...args) {
        const child = Phaser.Utils.Array.GetRandom(this.children);
        child.execute(...args);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/core/PlaySpriteAnimationActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class PlaySpriteAnimationActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    animationKey = "";
    ignoreIfPlaying = false;
    /* START-USER-CODE */
    execute(...args) {
        const obj = this.getActionTargetObject(args);
        obj.once("animationcomplete-" + this.animationKey, () => this.executeChildren(...args));
        obj.play(this.animationKey, this.ignoreIfPlaying);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/core/AssignOpComp.js
// You can write more code here
/* END-USER-IMPORTS */
class AssignOpComp {
    constructor(gameObject) {
        this.gameObject = gameObject;
        gameObject["__AssignOpComp"] = this;
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    static getComponent(gameObject) {
        return gameObject["__AssignOpComp"];
    }
    gameObject;
    operator = "=";
    /* START-USER-CODE */
    static computeValue(node, oldValue, newValue) {
        const comp = AssignOpComp.getComponent(node);
        if (comp) {
            switch (comp.operator) {
                case "+=":
                    return oldValue + newValue;
                case "*=":
                    return oldValue * newValue;
                default:
                    return newValue;
            }
        }
        return newValue;
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/core/SetAngleActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */

/* END-USER-IMPORTS */
class SetAngleActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    angle = 0;
    /* START-USER-CODE */
    execute(...args) {
        const obj = this.getActionTargetObject(args);
        obj.angle = AssignOpComp.computeValue(this, obj.angle, this.angle);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/core/SetScaleXActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */

/* END-USER-IMPORTS */
class SetScaleXActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    scaleX = 1;
    /* START-USER-CODE */
    execute(...args) {
        const obj = this.getActionTargetObject(args);
        obj.scaleX = AssignOpComp.computeValue(this, obj.scaleX, this.scaleX);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/core/SetScaleYActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */

/* END-USER-IMPORTS */
class SetScaleYActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    scaleY = 1;
    /* START-USER-CODE */
    execute(...args) {
        const obj = this.getActionTargetObject(args);
        obj.scaleY = AssignOpComp.computeValue(this, obj.scaleY, this.scaleY);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/core/SetXActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */

/* END-USER-IMPORTS */
class SetXActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    x = 0;
    /* START-USER-CODE */
    execute(...args) {
        const obj = this.getActionTargetObject(args);
        obj.x = AssignOpComp.computeValue(this, obj.x, this.x);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/core/SetYActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */

/* END-USER-IMPORTS */
class SetYActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    y = 0;
    /* START-USER-CODE */
    execute(...args) {
        const obj = this.getActionTargetObject(args);
        obj.y = AssignOpComp.computeValue(this, obj.y, this.y);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/core/FlipActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class FlipActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    horizontal = false;
    vertical = false;
    /* START-USER-CODE */
    execute(...args) {
        const obj = this.getActionTargetObject(args);
        if (this.horizontal) {
            obj.flipX = !obj.flipX;
        }
        if (this.vertical) {
            obj.flipY = !obj.flipY;
        }
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/core/SpawnActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class SpawnActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    objectPrefab;
    spawnInParentPosition = true;
    /* START-USER-CODE */
    execute(...args) {
        if (!this.objectPrefab) {
            return;
        }
        const obj = new this.objectPrefab(this.scene);
        this.scene.events.emit("scene-awake");
        if (this.spawnInParentPosition) {
            const sprite = this.getActionTargetObject(args);
            obj.x = sprite.x;
            obj.y = sprite.y;
        }
        this.scene.add.existing(obj);
        this.executeChildren(obj);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/random/RandomMultipleComp.js
// You can write more code here
/* START OF COMPILED CODE */
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class RandomMultipleComp {
    constructor(gameObject) {
        this.gameObject = gameObject;
        gameObject["__RandomMultipleComp"] = this;
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    static getComponent(gameObject) {
        return gameObject["__RandomMultipleComp"];
    }
    gameObject;
    multiple = 10;
    min = 0;
    max = 1000;
    /* START-USER-CODE */
    getRandomMultipleInRange(min, max, multiple) {
        // Calculate the range of numbers between min and max
        const range = max - min + 1;
        // Generate a random number within the range
        const randomOffset = Math.floor(Math.random() * range);
        // Find the closest multiple within the chosen range
        const randomMultiple = min + randomOffset - ((min + randomOffset) % multiple);
        return randomMultiple;
    }
    getRandomMultiple() {
        return this.getRandomMultipleInRange(this.min, this.max, this.multiple);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/random/RandomInArrayComp.js
// You can write more code here
/* START OF COMPILED CODE */
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class RandomInArrayComp {
    constructor(gameObject) {
        this.gameObject = gameObject;
        gameObject["__RandomInArrayComp"] = this;
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    static getComponent(gameObject) {
        return gameObject["__RandomInArrayComp"];
    }
    gameObject;
    options = [];
    /* START-USER-CODE */
    getRandomInArray() {
        return Phaser.Utils.Array.GetRandom(this.options);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/random/RandomBetweenComp.js
// You can write more code here
/* START OF COMPILED CODE */
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class RandomBetweenComp {
    constructor(gameObject) {
        this.gameObject = gameObject;
        gameObject["__RandomBetweenComp"] = this;
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    static getComponent(gameObject) {
        return gameObject["__RandomBetweenComp"];
    }
    gameObject;
    min = 0;
    max = 1000;
    /* START-USER-CODE */
    getRandomBetween() {
        return Phaser.Math.Between(this.min, this.max);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/random/GetRandom.js



class GetRandom {
    static getRandom(node) {
        let result = 0;
        {
            const comp = RandomMultipleComp.getComponent(node);
            if (comp) {
                result = comp.getRandomMultiple();
            }
        }
        {
            const comp = RandomInArrayComp.getComponent(node);
            if (comp) {
                result = comp.getRandomInArray();
            }
        }
        {
            const comp = RandomBetweenComp.getComponent(node);
            if (comp) {
                result = comp.getRandomBetween();
            }
        }
        return result;
    }
}

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/random/SetRandomXActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */


/* END-USER-IMPORTS */
class SetRandomXActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    /* START-USER-CODE */
    execute(...args) {
        const obj = this.getActionTargetObject(args);
        const newValue = GetRandom.getRandom(this);
        obj.x = AssignOpComp.computeValue(this, obj.x, newValue);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/random/SetRandomYActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */


/* END-USER-IMPORTS */
class SetRandomYActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    /* START-USER-CODE */
    execute(...args) {
        const obj = this.getActionTargetObject(args);
        const newValue = GetRandom.getRandom(this);
        obj.y = AssignOpComp.computeValue(this, obj.y, newValue);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/animations/DelayConfigComp.js
// You can write more code here
/* START OF COMPILED CODE */
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class DelayConfigComp {
    constructor(gameObject) {
        this.gameObject = gameObject;
        gameObject["__DelayConfigComp"] = this;
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    static getComponent(gameObject) {
        return gameObject["__DelayConfigComp"];
    }
    gameObject;
    delay = 0;
    /* START-USER-CODE */
    static getDelay(obj, defaultValue) {
        const comp = DelayConfigComp.getComponent(obj);
        if (comp) {
            return comp.delay;
        }
        return defaultValue;
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/animations/MoveInSceneActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */



/* END-USER-IMPORTS */
class MoveInSceneActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    from = "NONE";
    /* START-USER-CODE */
    execute(...args) {
        const sprite = this.getActionTargetObject(args);
        const duration = DurationConfigComp.getDuration(this, 250);
        const delay = DelayConfigComp.getDelay(this, 0);
        const ease = EaseConfigComp.getEase(this, "Expo");
        const { x, y } = sprite;
        let fromX = x;
        let fromY = y;
        switch (this.from) {
            case "LEFT":
                fromX = -sprite.displayWidth;
                break;
            case "RIGHT":
                fromX = this.scene.scale.width + sprite.displayWidth;
                break;
            case "TOP":
                fromY = -sprite.displayHeight;
                break;
            case "BOTTOM":
                fromY = this.scene.scale.height + sprite.displayHeight;
                break;
        }
        sprite.setPosition(fromX, fromY);
        this.scene.add.tween({
            targets: sprite,
            x,
            y,
            duration,
            delay,
            ease,
            onComplete: () => {
                this.executeChildren();
            }
        });
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/animations/MoveOutSceneActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */



/* END-USER-IMPORTS */
class MoveOutSceneActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    to = "NONE";
    /* START-USER-CODE */
    execute(...args) {
        if (!this.gameObject) {
            return;
        }
        const sprite = this.getActionTargetObject(args);
        const duration = DurationConfigComp.getDuration(this, 250);
        const delay = DelayConfigComp.getDelay(this, 0);
        const ease = EaseConfigComp.getEase(this, "Expo.in");
        let { x, y } = sprite;
        switch (this.to) {
            case "LEFT":
                x = -sprite.displayWidth;
                break;
            case "RIGHT":
                x = this.scene.scale.width + sprite.displayWidth;
                break;
            case "TOP":
                y = -sprite.displayHeight;
                break;
            case "BOTTOM":
                y = this.scene.scale.height + sprite.displayHeight;
                break;
        }
        this.scene.add.tween({
            targets: sprite,
            x,
            y,
            duration,
            delay,
            ease,
            onComplete: () => {
                this.executeChildren();
            }
        });
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/animations/PushActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */

/* END-USER-IMPORTS */
class PushActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    /* START-USER-CODE */
    _executing = false;
    execute(args) {
        if (this._executing) {
            return;
        }
        this._executing = true;
        const duration = DurationConfigComp.getDuration(this, 80);
        const obj = this.getActionTargetObject(args);
        const { scaleX, scaleY } = obj;
        this.scene.add.tween({
            targets: obj,
            scaleX: scaleX * 0.8,
            scaleY: scaleY * 0.8,
            duration,
            yoyo: true,
            onComplete: () => {
                this._executing = false;
                this.executeChildren(args);
            }
        });
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/animations/FadeActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */



/* END-USER-IMPORTS */
class FadeActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    fadeDirection = "FadeIn";
    /* START-USER-CODE */
    execute(...args) {
        const sprite = this.getActionTargetObject(args);
        const duration = DurationConfigComp.getDuration(this, 250);
        const delay = DelayConfigComp.getDelay(this, 0);
        const ease = EaseConfigComp.getEase(this, "Expo");
        const from = this.fadeDirection === "FadeIn" ? 0 : sprite.alpha;
        const to = this.fadeDirection === "FadeIn" ? sprite.alpha : 0;
        sprite.alpha = from;
        this.scene.add.tween({
            targets: sprite,
            alpha: { from, to },
            duration,
            delay,
            ease,
            onComplete: () => {
                this.executeChildren();
            }
        });
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/timer/DelayActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class DelayActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    delay = 0;
    /* START-USER-CODE */
    execute(...args) {
        this.scene.time.addEvent({
            delay: this.delay,
            callback: () => {
                this.executeChildren(...args);
            }
        });
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/timer/DelayRandomActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */

/* END-USER-IMPORTS */
class DelayRandomActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    /* START-USER-CODE */
    execute(...args) {
        const delay = GetRandom.getRandom(this);
        this.scene.time.addEvent({
            delay,
            callback: () => {
                this.executeChildren(...args);
            }
        });
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/timer/EmitRandomTickActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */

/* END-USER-IMPORTS */
class EmitRandomTickActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    /* START-USER-CODE */
    _target;
    execute(...args) {
        this._target = this.getActionTargetObject(args);
        this.nextTick(...args);
    }
    nextTick(...args) {
        const delay = GetRandom.getRandom(this);
        this.scene.time.addEvent({
            delay,
            callback: () => {
                if (this._target && !this._target.scene) {
                    // don't exec children
                    // if the game object is disabled
                    return;
                }
                this.executeChildren(...args);
                this.nextTick(...args);
            }
        });
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/timer/EmitTickActionScript.js
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class EmitTickActionScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    delay = 1000;
    /* START-USER-CODE */
    execute(...args) {
        const target = this.getActionTargetObject(args);
        this.scene.time.addEvent({
            delay: this.delay,
            loop: true,
            callback: () => {
                if (target && !target.scene) {
                    // don't exec children
                    // if the game object is disabled
                    return;
                }
                this.executeChildren(...args);
            }
        });
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./node_modules/@phaserjs/editor-scripts-quick/out/index.js
// Arcade










// Audio







// Camera






// Core
























// Random






// Animations







// Timer





;// CONCATENATED MODULE: ./src/script-nodes/ScrollFactorScript.ts
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class ScrollFactorScript extends SpriteScript {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    x = 0;
    y = 0;
    /* START-USER-CODE */
    awake() {
        this.gameObject.setScrollFactor(this.x, this.y);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./src/prefabs/MovingPlatform1.ts
// You can write more code here
class MovingPlatform1 extends Phaser.GameObjects.Container {
    constructor(scene, x, y) {
        super(scene, x ?? 0, y ?? 0);
        scene.physics.add.existing(this, false);
        this.body.checkCollision.down = false;
        this.body.checkCollision.left = false;
        this.body.checkCollision.right = false;
        this.body.pushable = false;
        this.body.immovable = true;
        this.body.setOffset(14, 8);
        this.body.setSize(227, 112, false);
        // p2
        const p2 = scene.add.image(0, 0, "volcano", "Volcano Level Set_Platformer - Ground 10.png");
        p2.setOrigin(0, 0);
        this.add(p2);
        // p1
        const p1 = scene.add.image(128, 0, "volcano", "Volcano Level Set_Platformer - Ground 12.png");
        p1.setOrigin(0, 0);
        this.add(p1);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./src/script-nodes/HorizontalMoveScript.ts
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class HorizontalMoveScript extends SpriteScript {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    horizVelocity = 0;
    minX = 0;
    maxX = 3070;
    /* START-USER-CODE */
    start() {
        this.body.velocity.x = this.horizVelocity;
    }
    get body() {
        return this.gameObject.body;
    }
    update() {
        if (this.gameObject.x < this.minX) {
            this.body.velocity.x = Math.abs(this.horizVelocity);
        }
        if (this.gameObject.x > this.maxX) {
            this.body.velocity.x = -Math.abs(this.horizVelocity);
        }
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./src/prefabs/MovingPlatform2.ts
// You can write more code here
class MovingPlatform2 extends Phaser.GameObjects.Container {
    constructor(scene, x, y) {
        super(scene, x ?? 0, y ?? 0);
        scene.physics.add.existing(this, false);
        this.body.checkCollision.down = false;
        this.body.checkCollision.left = false;
        this.body.checkCollision.right = false;
        this.body.pushable = false;
        this.body.immovable = true;
        this.body.setOffset(7, 8);
        this.body.setSize(368, 17, false);
        // p3
        const p3 = scene.add.image(0, 0, "volcano", "Volcano Level Set_Platformer - Wooden Bridge.png");
        p3.setOrigin(0, 0);
        this.add(p3);
        // p2
        const p2 = scene.add.image(128, 0, "volcano", "Volcano Level Set_Platformer - Wooden Bridge.png");
        p2.setOrigin(0, 0);
        this.add(p2);
        // p1
        const p1 = scene.add.image(256, 0, "volcano", "Volcano Level Set_Platformer - Wooden Bridge.png");
        p1.setOrigin(0, 0);
        this.add(p1);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./src/prefabs/Platform.ts
// You can write more code here
class Platform extends Phaser.GameObjects.Image {
    constructor(scene, x, y, texture, frame) {
        super(scene, x ?? 399, y ?? 147, texture || "volcano", frame ?? "Volcano Level Set_Platformer - Stone.png");
        scene.physics.add.existing(this, false);
        this.body.checkCollision.down = false;
        this.body.checkCollision.left = false;
        this.body.checkCollision.right = false;
        this.body.pushable = false;
        this.body.immovable = true;
        this.body.setSize(128, 128, false);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./src/prefabs/Stone.ts
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class Stone extends Platform {
    constructor(scene, x, y, texture, frame) {
        super(scene, x ?? 393, y ?? 213, texture || "volcano", frame ?? "Volcano Level Set_Platformer - Stone.png");
        this.body.setOffset(0, 8);
        this.body.setSize(128, 120, false);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./src/script-nodes/FollowObjectScript.ts
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class FollowObjectScript extends SpriteScript {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    target;
    /* START-USER-CODE */
    offsetX = 0;
    offsetY = 0;
    start() {
        if (this.target) {
            this.offsetX = this.gameObject.x - this.target.x;
            this.offsetY = this.gameObject.y - this.target.y;
        }
    }
    update() {
        if (this.target) {
            this.gameObject.x = this.target.x + this.offsetX;
            this.gameObject.y = this.target.y + this.offsetY;
            if (this.gameObject.body && this.target.body) {
                this.gameObject.body.velocity.x = this.target.body.velocity.x;
                this.gameObject.body.velocity.y = this.target.body.velocity.y;
            }
        }
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./src/prefabs/Ladder.ts
/// <reference path="./Platform.ts"/>
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class Ladder extends Platform {
    constructor(scene, x, y, texture, frame) {
        super(scene, x ?? 251, y ?? 128, texture || "volcano", frame ?? "Volcano Level Set_Platformer - Ladder.png");
        this.setOrigin(0, 0);
        this.body.setOffset(7, 80);
        this.body.setSize(113, 48, false);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./src/prefabs/Player.ts
// You can write more code here
class Player extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y, texture, frame) {
        super(scene, x ?? 290.96234741048465, y ?? 207.0022148582068, texture || "player", frame ?? "Idle_001");
        this.setOrigin(0.5, 0.8096661022845779);
        scene.physics.add.existing(this, false);
        this.body.gravity.y = 1400;
        this.body.allowDrag = false;
        this.body.setOffset(99.5, 124);
        this.body.setSize(81, 87, false);
        // leftKey
        const leftKey = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT);
        // rightKey
        const rightKey = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT);
        // upKey
        const upKey = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.UP);
        // spaceKey
        const spaceKey = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
        // platformsCollider
        const platformsCollider = scene.physics.add.collider(this, []);
        // foodsCollider
        const foodsCollider = scene.physics.add.overlap(this, [], this.playerVsFood, undefined, this);
        this.platformsCollider = platformsCollider;
        this.foodsCollider = foodsCollider;
        this.leftKey = leftKey;
        this.rightKey = rightKey;
        this.upKey = upKey;
        this.spaceKey = spaceKey;
        /* START-USER-CTR-CODE */
        this.scene.events.once(Phaser.Scenes.Events.UPDATE, this.start, this);
        this.scene.events.on(Phaser.Scenes.Events.UPDATE, this.updatePlayer, this);
        /* END-USER-CTR-CODE */
    }
    platformsCollider;
    foodsCollider;
    leftKey;
    rightKey;
    upKey;
    spaceKey;
    platforms = [];
    foodItems = [];
    /* START-USER-CODE */
    leftDown = false;
    rightDown = false;
    upDown = false;
    jumpsCount = 0;
    lastWalkTime = 0;
    start() {
        // physics
        this.platformsCollider.object2 = this.platforms;
        this.foodsCollider.object2 = this.foodItems;
        // animation
        this.play("player-Idle");
        // controller
        this.jumpsCount = 0;
        this.lastWalkTime = 0;
        // sound
    }
    playerVsFood(player, foodItem) {
        foodItem.taken();
    }
    isKeyDown(key) {
        if (key) {
            return key.isDown;
        }
        return false;
    }
    updatePlayer(time, delta) {
        this.leftDown = this.leftDown || this.isKeyDown(this.leftKey);
        this.rightDown = this.rightDown || this.isKeyDown(this.rightKey);
        this.upDown = this.upDown || this.isKeyDown(this.upKey) || this.isKeyDown(this.spaceKey);
        const body = this.body;
        const xVelocity = 300;
        const yVelocity = -820;
        const touchingDown = body.touching.down;
        if (touchingDown) {
            this.jumpsCount = 0;
            if (time - this.lastWalkTime > 400) {
                body.velocity.x = 0;
            }
        }
        if (this.leftDown) {
            body.velocity.x = -xVelocity;
            if (touchingDown) {
                this.lastWalkTime = time;
            }
            this.flipX = true;
        }
        if (this.rightDown) {
            body.velocity.x = xVelocity;
            if (touchingDown) {
                this.lastWalkTime = time;
            }
            this.flipX = false;
        }
        if (this.upDown) {
            if (touchingDown || body.velocity.y > 0) {
                if (this.jumpsCount < 2) {
                    this.jumpsCount++;
                    body.velocity.y = yVelocity;
                }
            }
        }
        if (body.touching.down) {
            if (body.velocity.x === 0) {
                this.play("player-Idle", true);
            }
            else {
                this.play("player-Running", true);
            }
        }
        else {
            const current = this.anims.currentAnim;
            if (current) {
                if (current.key === "player-Jump Start") {
                    if (!this.anims.isPlaying) {
                        this.play("player-Jump Loop", true);
                    }
                }
                else {
                    if (current.key !== "player-Jump Loop") {
                        this.play("player-Jump Start", true);
                    }
                }
            }
        }
        this.leftDown = this.rightDown = this.upDown = false;
        // check bounds
        const bounds = this.scene.cameras.main.getBounds();
        if (this.x < bounds.x) {
            this.x = 0;
        }
        if (this.x > bounds.x + bounds.width) {
            this.x = bounds.x + bounds.width;
        }
        if (this.y < bounds.y) {
            this.y = bounds.y;
        }
        if (this.y > bounds.y + bounds.height + 200) {
            this.setPosition(130, 360);
        }
    }
    pressButton(direction) {
        switch (direction) {
            case "left":
                this.leftDown = true;
                break;
            case "right":
                this.rightDown = true;
                break;
            case "up":
                this.upDown = true;
                break;
        }
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./src/prefabs/FoodItem.ts
// You can write more code here
class FoodItem extends Phaser.GameObjects.Image {
    constructor(scene, x, y, texture, frame) {
        super(scene, x ?? 72, y ?? 70, texture || "volcano", frame ?? "Volcano Level Set_Collectable Object - Meat.png");
        scene.physics.add.existing(this, false);
        this.body.setSize(128, 128, false);
        /* START-USER-CTR-CODE */
        this.idleTween = this.scene.tweens.add({
            targets: this,
            scaleX: 0.8,
            scaleY: 0.8,
            angle: "-= 30",
            yoyo: true,
            repeat: -1,
            duration: 1000 + Math.random() * 1000
        });
        /* END-USER-CTR-CODE */
    }
    /* START-USER-CODE */
    idleTween;
    taken() {
        this.body.setEnable(false);
        this.idleTween.remove();
        this.scene.add.tween({
            targets: this,
            duration: 500,
            scaleX: 0.6,
            scaleY: 0.6,
            angle: 360,
            alpha: 0,
            y: "-=50",
            ease: Phaser.Math.Easing.Linear,
            onComplete: () => {
                this.destroy();
            },
            onCompleteScope: this
        });
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./src/script-nodes/PlayerControllerScript.ts
// You can write more code here
/* START OF COMPILED CODE */

/* END-USER-IMPORTS */
class PlayerControllerScript extends SpriteScript {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    player;
    direction = "left";
    /* START-USER-CODE */
    update() {
        const input = this.gameObject.scene.input;
        if (!input.activePointer.isDown) {
            return;
        }
        const objects = input.hitTestPointer(input.activePointer);
        if (objects.indexOf(this.gameObject) >= 0) {
            console.log("pressButton", this.direction);
            this.player?.pressButton(this.direction);
        }
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./src/prefabs/PlayerButton.ts
// You can write more code here
/* START OF COMPILED CODE */


/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class PlayerButton extends Phaser.GameObjects.Image {
    constructor(scene, x, y, texture, frame) {
        super(scene, x ?? 81, y ?? 72, texture || "ui", frame ?? "btn-up");
        // scrollFactorScript
        new ScrollFactorScript(this);
        // playerControllerScript
        const playerControllerScript = new PlayerControllerScript(this);
        this.playerControllerScript = playerControllerScript;
        /* START-USER-CTR-CODE */
        this.setInteractive();
        /* END-USER-CTR-CODE */
    }
    playerControllerScript;
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./src/scenes/Level.ts
// You can write more code here
/* START OF COMPILED CODE */
















/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class Level extends Phaser.Scene {
    constructor() {
        super("Level");
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    editorCreate() {
        // backgroundLayer
        const backgroundLayer = this.add.layer();
        // background
        const background = this.add.image(0, 1, "Volcano Level Set_Background - Layer 00");
        background.scaleX = 1.1;
        background.scaleY = 1.1;
        background.setOrigin(0, 0);
        background.tintTopLeft = 16777215;
        background.tintTopRight = 16777215;
        background.tintBottomLeft = 16777215;
        background.tintBottomRight = 16777215;
        backgroundLayer.add(background);
        // scrollFactorScript_1
        const scrollFactorScript_1 = new ScrollFactorScript(background);
        // platformBottomItemsLayer
        const platformBottomItemsLayer = this.add.layer();
        // signpost1
        const signpost1 = this.add.image(1536, -344, "volcano", "Volcano Level Set_Environment - Signpost 01.png");
        platformBottomItemsLayer.add(signpost1);
        // platformsLayer
        const platformsLayer = this.add.layer();
        // movingPlatform2
        const movingPlatform2 = new MovingPlatform1(this, 890, 256);
        platformsLayer.add(movingPlatform2);
        // horizontalMoveScript_3
        const horizontalMoveScript_3 = new HorizontalMoveScript(movingPlatform2);
        // movingPlatform1
        const movingPlatform1 = new MovingPlatform2(this, 311, 577);
        platformsLayer.add(movingPlatform1);
        // horizontalMoveScript_2
        const horizontalMoveScript_2 = new HorizontalMoveScript(movingPlatform1);
        // p4
        const p4 = this.add.image(128, 768, "volcano", "Volcano Level Set_Platformer - Ground Additional 03.png");
        platformsLayer.add(p4);
        // p3
        const p3 = this.add.image(256, 640, "volcano", "Volcano Level Set_Platformer - Ground 12.png");
        platformsLayer.add(p3);
        // p2
        const p2 = this.add.image(128, 640, "volcano", "Volcano Level Set_Platformer - Ground 11.png");
        platformsLayer.add(p2);
        // p1
        const p1 = this.add.image(0, 640, "volcano", "Volcano Level Set_Platformer - Ground 11.png");
        this.physics.add.existing(p1, false);
        p1.body.checkCollision.down = false;
        p1.body.checkCollision.left = false;
        p1.body.checkCollision.right = false;
        p1.body.pushable = false;
        p1.body.immovable = true;
        p1.body.setOffset(0, 8);
        p1.body.setSize(374, 32, false);
        platformsLayer.add(p1);
        // movingPlatform3
        const movingPlatform3 = new MovingPlatform1(this, 1920, 0);
        platformsLayer.add(movingPlatform3);
        // horizontalMoveScript_1
        const horizontalMoveScript_1 = new HorizontalMoveScript(movingPlatform3);
        // movingPlatform4
        const movingPlatform4 = new MovingPlatform2(this, 1882, 590);
        platformsLayer.add(movingPlatform4);
        // horizontalMoveScript
        const horizontalMoveScript = new HorizontalMoveScript(movingPlatform4);
        // p9
        const p9 = this.add.image(2880, 640, "volcano", "Volcano Level Set_Platformer - Ground Additional 03.png");
        p9.setOrigin(0, 0);
        platformsLayer.add(p9);
        // p8
        const p8 = this.add.image(2816, 640, "volcano", "Volcano Level Set_Platformer - Ground 10.png");
        this.physics.add.existing(p8, false);
        p8.body.checkCollision.down = false;
        p8.body.checkCollision.left = false;
        p8.body.checkCollision.right = false;
        p8.body.pushable = false;
        p8.body.immovable = true;
        p8.body.setOffset(10, 8);
        p8.body.setSize(541, 27, false);
        platformsLayer.add(p8);
        // p7
        const p7 = this.add.image(2944, 640, "volcano", "Volcano Level Set_Platformer - Ground 11.png");
        platformsLayer.add(p7);
        // p6
        const p6 = this.add.image(3073, 640, "volcano", "Volcano Level Set_Platformer - Ground 11.png");
        platformsLayer.add(p6);
        // p5
        const p5 = this.add.image(3200, 640, "volcano", "Volcano Level Set_Platformer - Ground 11.png");
        platformsLayer.add(p5);
        // p12
        const p12 = new Stone(this, 1536, 384);
        platformsLayer.add(p12);
        // p11
        const p11 = new Stone(this, 1536, -256);
        platformsLayer.add(p11);
        // p10
        const p10 = new Stone(this, 1664, -256);
        platformsLayer.add(p10);
        // p13
        const p13 = new Stone(this, 1792, -256);
        platformsLayer.add(p13);
        // platformTopItemsLayer
        const platformTopItemsLayer = this.add.layer();
        // endFlag
        const endFlag = this.add.image(2944, 526, "volcano", "Volcano Level Set_Environment - White Flag.png");
        platformTopItemsLayer.add(endFlag);
        // signpost
        const signpost = this.add.image(131, 519, "volcano", "Volcano Level Set_Environment - Signpost 01.png");
        platformTopItemsLayer.add(signpost);
        // skull1
        const skull1 = this.add.image(2093, -28, "volcano", "Volcano Level Set_Environment - Skull.png");
        platformTopItemsLayer.add(skull1);
        // followObjectScript_3
        const followObjectScript_3 = new FollowObjectScript(skull1);
        // lava2
        const lava2 = this.add.image(1059, 250, "volcano", "Volcano Level Set_Environment - Lava 02.png");
        platformTopItemsLayer.add(lava2);
        // followObjectScript_2
        const followObjectScript_2 = new FollowObjectScript(lava2);
        // lava1
        const lava1 = this.add.image(599, 576, "volcano", "Volcano Level Set_Environment - Lava 02.png");
        platformTopItemsLayer.add(lava1);
        // followObjectScript_1
        const followObjectScript_1 = new FollowObjectScript(lava1);
        // lava3
        const lava3 = this.add.image(233, 571, "volcano", "Volcano Level Set_Environment - Lava 02.png");
        platformTopItemsLayer.add(lava3);
        // laddersLayer
        const laddersLayer = this.add.layer();
        // ladder5
        const ladder5 = new Ladder(this, 1468, -150, "volcano", "Volcano Level Set_Platformer - Ladder.png");
        laddersLayer.add(ladder5);
        // ladder4
        const ladder4 = new Ladder(this, 1472, -272, "volcano", "Volcano Level Set_Platformer - Ladder.png");
        laddersLayer.add(ladder4);
        // ladder3
        const ladder3 = new Ladder(this, 1475, -22, "volcano", "Volcano Level Set_Platformer - Ladder.png");
        laddersLayer.add(ladder3);
        // ladder2
        const ladder2 = new Ladder(this, 1467, 106, "volcano", "Volcano Level Set_Platformer - Ladder.png");
        laddersLayer.add(ladder2);
        // ladder1
        const ladder1 = new Ladder(this, 1475, 208);
        laddersLayer.add(ladder1);
        // ladder6
        const ladder6 = new Ladder(this, 952, 321);
        laddersLayer.add(ladder6);
        // followObjectScript
        const followObjectScript = new FollowObjectScript(ladder6);
        // playerLayer
        const playerLayer = this.add.layer();
        // player
        const player = new Player(this, 104, 482, "player", "Idle_001");
        playerLayer.add(player);
        // onAwakeScript_4
        const onAwakeScript_4 = new OnAwakeScript(player);
        // cameraStartFollowActionScript
        new CameraStartFollowActionScript(onAwakeScript_4);
        // pickItemsLayer
        const pickItemsLayer = this.add.layer();
        // meet3
        const meet3 = new FoodItem(this, 1232, 33, "volcano", "Volcano Level Set_Collectable Object - Meat.png");
        pickItemsLayer.add(meet3);
        // meet2
        const meet2 = new FoodItem(this, 2250, 278, "volcano", "Volcano Level Set_Collectable Object - Meat.png");
        pickItemsLayer.add(meet2);
        // meet1
        const meet1 = new FoodItem(this, 747, 386);
        pickItemsLayer.add(meet1);
        // controlsLayer
        const controlsLayer = this.add.layer();
        // btn_left
        const btn_left = new PlayerButton(this, 880, 640, "ui", "btn-left");
        controlsLayer.add(btn_left);
        // onAwakeScript_1
        const onAwakeScript_1 = new OnAwakeScript(btn_left);
        // moveInSceneActionScript_1
        const moveInSceneActionScript_1 = new MoveInSceneActionScript(onAwakeScript_1);
        // btn_right
        const btn_right = new PlayerButton(this, 1080, 640, "ui", "btn-right");
        controlsLayer.add(btn_right);
        // onAwakeScript_2
        const onAwakeScript_2 = new OnAwakeScript(btn_right);
        // moveInSceneActionScript_2
        const moveInSceneActionScript_2 = new MoveInSceneActionScript(onAwakeScript_2);
        // btn_up
        const btn_up = new PlayerButton(this, 126, 640);
        controlsLayer.add(btn_up);
        // onAwakeScript
        const onAwakeScript = new OnAwakeScript(btn_up);
        // moveInSceneActionScript
        const moveInSceneActionScript = new MoveInSceneActionScript(onAwakeScript);
        // debugLayer
        this.add.layer();
        // onAwakeScript_3
        const onAwakeScript_3 = new OnAwakeScript(this);
        // fadeCameraActionScript
        new FadeCameraActionScript(onAwakeScript_3);
        // lists
        const platforms = [p1, movingPlatform1, movingPlatform2, movingPlatform3, movingPlatform4, p8, p12, p13, p10, p11, ladder1, ladder2, ladder3, ladder5, ladder4, ladder6];
        const foodItems = [meet1, meet3, meet2];
        // scrollFactorScript_1 (prefab fields)
        scrollFactorScript_1.x = 0.1;
        // horizontalMoveScript_3 (prefab fields)
        horizontalMoveScript_3.horizVelocity = -50;
        horizontalMoveScript_3.minX = 540;
        horizontalMoveScript_3.maxX = 1170;
        // horizontalMoveScript_2 (prefab fields)
        horizontalMoveScript_2.horizVelocity = 100;
        horizontalMoveScript_2.minX = 310;
        horizontalMoveScript_2.maxX = 924;
        // horizontalMoveScript_1 (prefab fields)
        horizontalMoveScript_1.horizVelocity = -50;
        horizontalMoveScript_1.minX = 1900;
        horizontalMoveScript_1.maxX = 2224;
        // horizontalMoveScript (prefab fields)
        horizontalMoveScript.horizVelocity = 100;
        horizontalMoveScript.minX = 1720;
        horizontalMoveScript.maxX = 2360;
        // followObjectScript_3 (prefab fields)
        followObjectScript_3.target = movingPlatform3;
        // followObjectScript_2 (prefab fields)
        followObjectScript_2.target = movingPlatform2;
        // followObjectScript_1 (prefab fields)
        followObjectScript_1.target = movingPlatform1;
        // followObjectScript (prefab fields)
        followObjectScript.target = movingPlatform2;
        // player (prefab fields)
        player.platforms = platforms;
        player.foodItems = foodItems;
        // btn_left.playerControllerScript (prefab fields)
        btn_left.playerControllerScript.player = player;
        btn_left.playerControllerScript.direction = "left";
        // moveInSceneActionScript_1 (prefab fields)
        moveInSceneActionScript_1.from = "BOTTOM";
        // moveInSceneActionScript_1 (components)
        const moveInSceneActionScript_1DurationConfigComp = new DurationConfigComp(moveInSceneActionScript_1);
        moveInSceneActionScript_1DurationConfigComp.duration = 750;
        const moveInSceneActionScript_1DelayConfigComp = new DelayConfigComp(moveInSceneActionScript_1);
        moveInSceneActionScript_1DelayConfigComp.delay = 750;
        // btn_right.playerControllerScript (prefab fields)
        btn_right.playerControllerScript.player = player;
        btn_right.playerControllerScript.direction = "right";
        // moveInSceneActionScript_2 (prefab fields)
        moveInSceneActionScript_2.from = "BOTTOM";
        // moveInSceneActionScript_2 (components)
        const moveInSceneActionScript_2DurationConfigComp = new DurationConfigComp(moveInSceneActionScript_2);
        moveInSceneActionScript_2DurationConfigComp.duration = 750;
        const moveInSceneActionScript_2DelayConfigComp = new DelayConfigComp(moveInSceneActionScript_2);
        moveInSceneActionScript_2DelayConfigComp.delay = 750;
        // btn_up.playerControllerScript (prefab fields)
        btn_up.playerControllerScript.player = player;
        btn_up.playerControllerScript.direction = "up";
        // moveInSceneActionScript (prefab fields)
        moveInSceneActionScript.from = "BOTTOM";
        // moveInSceneActionScript (components)
        const moveInSceneActionScriptDurationConfigComp = new DurationConfigComp(moveInSceneActionScript);
        moveInSceneActionScriptDurationConfigComp.duration = 750;
        const moveInSceneActionScriptDelayConfigComp = new DelayConfigComp(moveInSceneActionScript);
        moveInSceneActionScriptDelayConfigComp.delay = 750;
        this.player = player;
        this.events.emit("scene-awake");
    }
    player;
    /* START-USER-CODE */
    create() {
        this.editorCreate();
        this.cameras.main.setBounds(0, -800, 3000, 750 + 800);
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./src/script-nodes/PreloadBarUpdaterScript.ts
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */
class PreloadBarUpdaterScript extends ScriptNode {
    constructor(parent) {
        super(parent);
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    /* START-USER-CODE */
    get gameObject() {
        return super.gameObject;
    }
    awake() {
        const fullWidth = this.gameObject.width;
        this.scene.load.on(Phaser.Loader.Events.PROGRESS, (p) => {
            this.gameObject.width = fullWidth * p;
        });
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./src/scenes/Preload.ts
// You can write more code here
/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
// Removed hard-coded asset pack import - now using configurable path
/* END-USER-IMPORTS */
class Preload extends Phaser.Scene {
    assetsBaseUrl = './static/assets/';
    constructor() {
        super("Preload");
        /* START-USER-CTR-CODE */
        // Write your code here.
        /* END-USER-CTR-CODE */
    }
    setAssetsBaseUrl(url) {
        this.assetsBaseUrl = url;
    }
    editorCreate() {
        // guapen
        const guapen = this.add.image(505.0120544433594, 360, "guapen");
        guapen.scaleX = 0.32715486817515643;
        guapen.scaleY = 0.32715486817515643;
        // progressBar
        const progressBar = this.add.rectangle(553.0120849609375, 361, 256, 20);
        progressBar.setOrigin(0, 0);
        progressBar.isFilled = true;
        progressBar.fillColor = 14737632;
        // preloadUpdater
        new PreloadBarUpdaterScript(progressBar);
        // progressBarBg
        const progressBarBg = this.add.rectangle(553.0120849609375, 361, 256, 20);
        progressBarBg.setOrigin(0, 0);
        progressBarBg.fillColor = 14737632;
        progressBarBg.isStroked = true;
        // loadingText
        const loadingText = this.add.text(552.0120849609375, 329, "", {});
        loadingText.text = "Loading...";
        loadingText.setStyle({ "color": "#e0e0e0", "fontFamily": "arial", "fontSize": "20px" });
        this.events.emit("scene-awake");
    }
    /* START-USER-CODE */
    // Write your code here
    preload() {
        this.editorCreate();
        // Get asset base URL from scene data if available
        const volcanoGame = this.data.get('volcanoGame');
        const assetBaseUrl = volcanoGame?.options?.assetsBaseUrl || this.assetsBaseUrl;
        // Use configurable asset path
        const configurableAssetPackUrl = assetBaseUrl + "asset-pack.json";
        console.log('Loading asset pack from:', configurableAssetPackUrl);
        this.load.pack("asset-pack", configurableAssetPackUrl);
    }
    create() {
        this.scene.start("Level");
    }
}
/* END OF COMPILED CODE */
// You can write more code here

;// CONCATENATED MODULE: ./src/VolcanoGame.ts



class VolcanoGame {
    game = null;
    container;
    options;
    constructor(container, options = {}) {
        this.container = container;
        this.options = {
            width: 1280,
            height: 720,
            assetsBaseUrl: './static/assets/',
            backgroundColor: "#2f2f2f",
            ...options
        };
    }
    start() {
        if (this.game) {
            console.warn('Game is already running!');
            return;
        }
        // Create Boot scene that loads initial assets
        class Boot extends (external_commonjs_phaser_commonjs2_phaser_amd_phaser_root_Phaser_default()).Scene {
            constructor() {
                super("Boot");
            }
            preload() {
                // Get volcanoGame from scene data
                const volcanoGame = this.data.get('volcanoGame');
                if (volcanoGame) {
                    const preloadAssetPackUrl = `${volcanoGame.options.assetsBaseUrl}preload-asset-pack.json`;
                    this.load.pack("pack", preloadAssetPackUrl);
                }
            }
            create() {
                // Get volcanoGame from scene data
                const volcanoGame = this.data.get('volcanoGame');
                if (volcanoGame) {
                    // Configure the Preload scene with the correct asset base URL BEFORE starting it
                    const preloadScene = this.scene.get("Preload");
                    if (preloadScene) {
                        preloadScene.setAssetsBaseUrl(volcanoGame.options.assetsBaseUrl);
                    }
                }
                this.scene.start("Preload", { volcanoGame: volcanoGame });
            }
        }
        // Create the Phaser game
        this.game = new (external_commonjs_phaser_commonjs2_phaser_amd_phaser_root_Phaser_default()).Game({
            width: this.options.width,
            height: this.options.height,
            backgroundColor: this.options.backgroundColor,
            parent: this.container,
            scale: {
                mode: (external_commonjs_phaser_commonjs2_phaser_amd_phaser_root_Phaser_default()).Scale.ScaleModes.FIT,
                autoCenter: (external_commonjs_phaser_commonjs2_phaser_amd_phaser_root_Phaser_default()).Scale.Center.CENTER_BOTH
            },
            physics: {
                default: "arcade",
                arcade: {}
            },
            input: {
                activePointers: 2
            },
            scene: [Boot, Preload, Level]
        });
        // Start the boot scene with volcanoGame data
        this.game.scene.start("Boot", { volcanoGame: this });
    }
    stop() {
        if (this.game) {
            this.game.scene.stop("Boot");
            this.game.scene.stop("Preload");
            this.game.scene.stop("Level");
        }
    }
    destroy() {
        if (this.game) {
            this.game.destroy(true);
            this.game = null;
        }
    }
    // Getter for the Phaser game instance (for advanced users)
    getGameInstance() {
        return this.game;
    }
}
// Export as default for easy importing
/* harmony default export */ const src_VolcanoGame = (VolcanoGame);

})();

__webpack_exports__ = __webpack_exports__["default"];
/******/ 	return __webpack_exports__;
/******/ })()
;
});