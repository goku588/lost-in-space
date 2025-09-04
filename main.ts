namespace SpriteKind {
    export const Asteroid = SpriteKind.create()
    export const badShoot = SpriteKind.create()
    export const myShoot = SpriteKind.create()
    export const Tourelle = SpriteKind.create()
    export const badShip = SpriteKind.create()
    export const Bonus = SpriteKind.create()
    export const LifeUp = SpriteKind.create()
    export const ShootQuick = SpriteKind.create()
    export const Screen = SpriteKind.create()
}
sprites.onOverlap(SpriteKind.badShoot, SpriteKind.Player, function (sprite, otherSprite) {
    sprite.destroy(effects.fire, 100)
    info.changeLifeBy(-1)
})
scene.onHitWall(SpriteKind.Player, function (sprite, location) {
    game.over(false)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    bomb = sprites.createProjectileFromSprite(img`
        . 4 4 4 . 
        4 5 5 5 4 
        4 5 5 5 4 
        . 4 4 4 . 
        `, ship, screenCenter.vx + 100, 20)
    bomb.ax = -50
    bomb.ay = 300
    bomb.setKind(SpriteKind.myShoot)
    pause(500)
})
sprites.onOverlap(SpriteKind.myShoot, SpriteKind.badShip, function (sprite, otherSprite) {
    otherSprite.destroy(effects.ashes, 100)
    sprite.destroy()
    info.changeScoreBy(10)
})
function createLevel (col: number) {
    tiles.setTileAt(tiles.getTileLocation(col, 0), assets.tile`tile4`)
    tiles.setTileAt(tiles.getTileLocation(col, 7), assets.tile`tile5`)
    if (screenCenter.x + 80 < 1020 - scene.screenWidth()) {
        if (Math.percentChance(20)) {
            tourelle = sprites.create(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . 3 3 3 3 3 3 3 . . . . 
                . . . . . 3 3 3 3 3 3 3 . . . . 
                . . . . 2 2 2 2 2 2 2 2 2 . . . 
                . . . 2 2 2 2 2 2 2 2 2 2 2 . . 
                . . 2 2 2 1 2 2 2 2 2 1 2 2 2 . 
                . . 2 2 1 1 1 2 2 2 1 1 1 2 2 . 
                . . 1 1 1 1 1 1 2 1 1 1 1 1 1 . 
                . . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
                . . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, SpriteKind.Tourelle)
            if (Math.percentChance(75)) {
                hTourelle = 116
            } else {
                tourelle.image.flipY()
                hTourelle = 3
            }
            tourelle.setPosition(col * 16 + 8, hTourelle)
        } else {
            if (Math.percentChance(20)) {
                row = randint(1, 6)
                tiles.setTileAt(tiles.getTileLocation(col, row), assets.tile`tile6`)
                tiles.setWallAt(tiles.getTileLocation(col, row), true)
            }
        }
    }
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.ShootQuick, function (sprite, otherSprite) {
    otherSprite.destroy()
    coolDown = 0
    pause(5000)
    coolDown = 500
})
function animateEnemies () {
    for (let value of sprites.allOfKind(SpriteKind.Tourelle)) {
        if (Math.percentChance(100)) {
            projectile = sprites.createProjectileFromSprite(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . 4 . . . . . . . . 
                . . . . . . 5 5 5 . . . . . . . 
                . . . . . 4 5 4 5 4 . . . . . . 
                . . . . . . 5 5 5 . . . . . . . 
                . . . . . . . 4 . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, value, 0, 0)
            projectile.setKind(SpriteKind.badShoot)
            xVel = ship.x - projectile.x
            yVel = ship.y - projectile.y
            hypotenuse = Math.sqrt(xVel * xVel + yVel * yVel)
            projectile.setVelocity(xVel * (50 / hypotenuse), yVel * (50 / hypotenuse))
        }
    }
    for (let value2 of sprites.allOfKind(SpriteKind.badShip)) {
        if (Math.percentChance(60)) {
            projectile = sprites.createProjectileFromSprite(img`
                . . . . . . . . . . . . . . . . 
                . b b b b b . . . . . . . . . . 
                . b b b b b . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, value2, -200, 0)
            projectile.setKind(SpriteKind.badShoot)
        }
    }
}
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    shoot = sprites.createProjectileFromSprite(img`
        . . . . . 5 5 5 5 5 . 
        . . 5 5 5 5 5 5 5 5 5 
        5 5 5 5 5 5 5 5 5 5 5 
        . . 5 5 5 5 5 5 5 5 5 
        . . . . . 5 5 5 5 5 . 
        `, ship, 150, 0)
    shoot.setKind(SpriteKind.myShoot)
    pause(coolDown)
})
function createBonus () {
    if (Math.percentChance(5)) {
        lifeUp = sprites.create(img`
            . . . . . . . . . . . . . . . . 
            . . . 7 7 7 7 7 7 7 . . . . . . 
            . . 7 7 5 5 5 5 5 7 7 . . . . . 
            . 7 7 5 5 5 6 6 6 5 7 7 . . . . 
            7 7 5 5 5 5 6 6 6 6 5 7 7 . . . 
            7 5 5 5 5 5 6 6 6 6 6 5 7 . . . 
            7 5 5 5 5 5 6 6 6 6 6 5 7 . . . 
            7 5 6 6 6 6 6 6 6 6 6 5 7 . . . 
            7 5 6 6 6 6 6 5 5 5 5 5 7 . . . 
            7 5 6 6 6 6 6 5 5 5 5 5 7 . . . 
            7 7 5 6 6 6 6 5 5 5 5 7 7 . . . 
            . 7 7 5 6 6 6 5 5 5 7 7 . . . . 
            . . 7 7 5 5 5 5 5 7 7 . . . . . 
            . . . 7 7 7 7 7 7 7 . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            `, SpriteKind.LifeUp)
        lifeUp.setPosition(screenCenter.x + scene.screenWidth(), randint(1, 10) * 10)
    }
    if (Math.percentChance(5)) {
        shootQuick = sprites.create(img`
            . . . . . . . . . . . . . . . . 
            . . . b b b b b b b . . . . . . 
            . . b b 5 5 5 5 5 b b . . . . . 
            . b b 5 5 5 a a a 5 b b . . . . 
            b b 5 5 5 5 a a a a 5 b b . . . 
            b 5 5 5 5 5 a a a a a 5 b . . . 
            b 5 5 5 5 5 a a a a a 5 b . . . 
            b 5 a a a a a a a a a 5 b . . . 
            b 5 a a a a a 5 5 5 5 5 b . . . 
            b 5 a a a a a 5 5 5 5 5 b . . . 
            b b 5 a a a a 5 5 5 5 b b . . . 
            . b b 5 a a a 5 5 5 b b . . . . 
            . . b b 5 5 5 5 5 b b . . . . . 
            . . . b b b b b b b . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            `, SpriteKind.ShootQuick)
        shootQuick.setPosition(screenCenter.x + scene.screenWidth(), randint(1, 10) * 10)
    }
}
scene.onHitWall(SpriteKind.badShip, function (sprite, location) {
    sprite.destroy(effects.ashes, 100)
})
function intitializeLevel () {
    tiles.setTilemap(tilemap`level1`)
    screenCenter.setPosition(80, 60)
    speed += -500
    for (let index = 0; index <= 9; index++) {
        tiles.setTileAt(tiles.getTileLocation(index, 0), assets.tile`tile4`)
        tiles.setTileAt(tiles.getTileLocation(index, 7), assets.tile`tile5`)
    }
}
sprites.onOverlap(SpriteKind.myShoot, SpriteKind.Tourelle, function (sprite, otherSprite) {
    otherSprite.destroy(effects.ashes, 100)
    sprite.destroy()
    info.changeScoreBy(20)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Asteroid, function (sprite, otherSprite) {
    otherSprite.destroy(effects.ashes, 100)
    info.changeLifeBy(-2)
})
scene.onHitWall(SpriteKind.Asteroid, function (sprite, location) {
    sprite.destroy(effects.ashes, 100)
})
function createEnemies () {
    if (Math.percentChance(80)) {
        meteor = sprites.create(img`
            . . . . . e e . . . . 
            . . . . e c e e e . . 
            . . . e c c c e e . . 
            . . e c c c c e e e . 
            . d d e c e e c e e . 
            . d d d d e c c c e . 
            . d d d d e c c c e . 
            . d d e d d d d e e . 
            . d d d d d d d d e . 
            . . d d d d d d d . . 
            . . . d d d d . . . . 
            . . . . . . . . . . . 
            . . . . . . . . . . . 
            `, SpriteKind.Asteroid)
        hMeteor = randint(1, 10)
        meteor.setPosition(screenCenter.x + scene.screenWidth() / 2, hMeteor * 10)
        meteor.vx = -50
    }
    if (Math.percentChance(50)) {
        nastyShip = sprites.create(img`
            . . 6 6 6 6 6 . . . . . . 
            . 8 8 8 6 6 6 6 . 5 . . . 
            8 8 8 8 8 6 6 6 5 5 4 . . 
            8 8 8 c 7 6 6 6 8 8 5 4 4 
            c c c c 7 7 6 6 8 8 5 4 . 
            c c 7 7 7 7 7 6 5 5 4 . . 
            . c 7 7 7 7 7 . . . . . . 
            . . . . . . . . . . . . . 
            `, SpriteKind.badShip)
        hNastyShip = randint(1, 10)
        while (hNastyShip == hMeteor) {
            hNastyShip = randint(1, 10)
        }
        nastyShip.setPosition(screenCenter.x + scene.screenWidth() / 2, hNastyShip * 10)
        nastyShip.follow(ship, 50)
    }
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.badShip, function (sprite, otherSprite) {
    otherSprite.destroy()
    info.changeLifeBy(-2)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.LifeUp, function (sprite, otherSprite) {
    otherSprite.destroy()
    info.changeLifeBy(1)
})
sprites.onOverlap(SpriteKind.myShoot, SpriteKind.Asteroid, function (sprite, otherSprite) {
    otherSprite.destroy(effects.ashes, 100)
    sprite.destroy()
    info.changeScoreBy(2)
})
function destroyEnemies () {
    for (let value3 of sprites.allOfKind(SpriteKind.Asteroid)) {
        if (value3.x < screenCenter.x - scene.screenWidth() / 2) {
            value3.destroy()
        }
    }
    for (let value4 of sprites.allOfKind(SpriteKind.Tourelle)) {
        if (value4.x < screenCenter.x - scene.screenWidth() / 2) {
            value4.destroy()
        }
    }
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.Tourelle, function (sprite, otherSprite) {
    game.over(false)
})
let timeAnimation = 0
let built = false
let hNastyShip = 0
let nastyShip: Sprite = null
let hMeteor = 0
let meteor: Sprite = null
let shootQuick: Sprite = null
let lifeUp: Sprite = null
let shoot: Sprite = null
let hypotenuse = 0
let yVel = 0
let xVel = 0
let projectile: Sprite = null
let row = 0
let hTourelle = 0
let tourelle: Sprite = null
let bomb: Sprite = null
let screenCenter: Sprite = null
let ship: Sprite = null
let coolDown = 0
scene.setBackgroundImage(img`
    11111111111111111111111111ccccc111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    11111111111111111111111111cccccc11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    1111111111111111111111111ccccccc11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    11111111111111111111111111cccccc11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    11111111111111111111111111cccccc11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    1111111111111111111111111ccccccc11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    1111111111111111111111111cccccc111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    111111111111111111111111ccccccc111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    1111111111111111111111111ccccccc11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    111111111111111111111111ccccccc111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    11111111111111111111111ccccccccc11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    1111111111111111111111111ccccccc11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    111111111111111111111111ccccccc111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    11111111111111111111111ccccccccc11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    11111111111111111111111ccccccccc11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    1111111111111111111111cccccccccc11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    11111111111111111111111ccccccccc11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    11111111111111111111111ccccccccc11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    11111111111111111111111ccccccccc11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    111111111111111111111ccccccccccc11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111c1111cc11111111111111111
    111111111111111111111ccccccccccc1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111cc111ccc11111111111111111
    111111111111111111111ccccccccdcc1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111cc111ccc11111111111111111
    11111111111111111111cccccccccecc111111111111111111111111111111111111111111111111111111c11111111111111111111111111111111111111111111111ccccccccc11111111111111111
    11111111111111111111cccccccccccc111111111111111111111111111111111111111111111111111111c11111111111111111111111111111111111111111111111ccccccccc11111111111111111
    11111111111111111111cccccccccccccc11111111111111111111111111111111111111111111111111c1cccc1111111111111111111111111111111111111111111cccccccccc11111111111111111
    11111111111111111111cccccccccccccc11111111111111111111111111111111111111111111111111c1cccc1111111111111111111111111111111111111111111cccccccccc11111111111111111
    11111111111111111111cccccccccccccc11111111111111111111111111111111111111111111111111c1cccc1111111111111111111111111111111111111111111cccccccccc11111111111111111
    11111111111111111111ccccccccccccccc1111111111111111111111111111111111111111111111111cccccccc1111111111111111111111111111111111111111ccccccccccc11111111111111111
    11111111111111111111ccccccccccccccc1111111111111111111111111111111111111111111111111cccccccc1111111111111111111111111111111111111111ccccccccccc11111111111111111
    11111111111111111111ccccccccccccccc1111111111111111111111111111111111111111111111111cccccccc1111111111111111111111111111111111111111ccccccccccc11111111111111111
    1111111111111111111cccccccccccccccc1111111111111111111111111111111111111111111111111ccccccccc111111111111111111111111111111111111111ccccccccccc11111111111111111
    1111111111111111111cccccccccccccccc1111111111111111111111111111111111111111111111111ccccccccc111111111111111111111111111111111111111ccccccccccc11111111111111111
    1111111111111111111cccccccccccccccc111111111111111111111111111111111111111111111111cccccccccc111cc1111111111111111111111111111111111ccccccccccc1111c111111111111
    111111111111111111ccccccccccccccccc111111111111111111111111111111111111111111111111cccccccccc111ccc111111111111111111111111111111111ccccccccccc111cc111111111111
    111111111111111111ccccccccccccccccc111111111111111111111111111111111111111111111111ccccccccccc11ccc11111111111111111111111111111111cccccccccccc111cc111111111111
    111111111111111111ccccccccccccccccc111111111111111111111111111111111111111111111111ccccccccccc11ccc11111111111111111111111111111111ccccccccccccccccc111111111111
    11111111111111111cccccccccccccccccc11111111111111111111111111111111111111111111111cccccccccccc1cccc11111111111111111111111111111111cccccccccccccccccc11111111111
    1111111111111111ccccccccccccccccccc11111111111111111111111111111111111111111111111ccccccccccccccccc1111111111111111111111111111111ccccccccccccccccccc11111111111
    1111111111111111ccccccccccccccccccc1111111111111111111111111111111111111111111111cccccccccccccccccc1111111111111111111111111111111ccccccccccccccccccc11111111111
    111111111111111cccccccccccccccccccc111111111111111111111111111111111111111111111cccccccccccccccccc1111111111111111111111111111111cccccccccccccccccccccc111111111
    111111111111111cccccccccccccccccccc111111111111111111111111111111111111111111111cccccccccccccccccc111111111111111111111111111111ccccccccccccccccccccccc111111111
    111111111111111cccccccccccccccccccc111111111111111111111111111111111111111111c1dcccccccccccccccccc111111111111111111111111111111cccccccccccccccccccccccc11111111
    111111111111111cccccccccccccccccccc111111111111111111111111111111111111111111118dcccccccccccccccccc1111111111111111111111111111ccccccccccccccccccccccccc11111111
    1111111111111cccccccccccccccccccccc11111111111111111111111111111111111111111111dccccccccccccccccccc1111111111111111111111111111ccccccccccccceccccccccccc11111111
    1111111111111cccccccccccccccccccccc111111111111111111111111111111111111111111cccccccccccccccccccccc11111111111111cc11111111111cccccccccccccccccccccccccc11111111
    1111111111111ccccccccccccccccccccccc11111111111111111111111111111111111111111cccccccccccccccccccccc11111111111111cc1111111111ccccccccccccccccccccccccccc11111111
    1111111111111cccccccccccccccccccccccc1111111111111111111111111111111111111111cccccccccccccccccccccc11111111111111cc111111111ccccccccccccccccccccccccccccc1111111
    1111111111111cccccccccccccccccccccccc1111111111111111111111111111111111111111cccccccccccccccccccccccc111111111111cc111111111ccccccccccccccccccccccccccccc1111111
    1111111111111ccccccccdccccccccccccccc1111111111111111111111111111111111111111cccccccccccccccccccccccc111111111111cc11111111cccccccccccccccccccccccccccccc1111111
    1111111111111cccccccceccccccccccccccc1111111111111111111111111111111111111111cccccccccccccccccccccccc111111111111cc11111111ccccccccccccccccccccccccccccccc111111
    1111111111111cccccccccccccccccccccccc1111111111111111111111111111111111111111ccccccccccccccccccccccccc111111111111c11ccccccccccccccccccccccccccccccccccccc111111
    1111111111111ccccccccccccccccccccccccc111111111111111111111111111111111111111ccccccccccccccccccccccccc111111111111c11ccccccccccccccccccccccccccccccccccccc111111
    1111111111111cccccccccccccccccccdcccc1111111111111111111111111111111111111111ccccccccccccccccccccccccc111111111111c11cccccccccccccccccccccccccccccccccccc1111111
    1111111111111cccccccccccccccccccedccc1111111111111111111111111111111111111111cccccccccccccccccccccccccc11111111111c1ccccccccccccccccccccccccccccccccccccc1111111
    11111111111111cccccccccccccccccccccc1111111111111111111111111111111111111111cccccccccccccccccccecccccccc111111111ccccccccccccccccccccccccccccccccccccccccc111111
    11111111111111cccccccccccccccccccccc111111111111111111111111111111111111111ccccccccccccccccccccccccccccc11111111c1cccccccccccccccccccccccccccccccccccccccc111111
    1111111111111111cccccccccccccccccccccc1111111111111111111111111111111111111ccccccccccccccccccccccccccccc111111111cccccccccccccccccccccccccccccccccccccccc1111111
    11111111111111111ccccccccccccccccccccc1111111111111111111111111111111111111ccccccccccccccccccccccccccccc111111111cccccccccccccccccccccccccccccccccccccccc1111111
    11111111111111111ccccccccccccccccccccc1111111111111111111111111111111111111ccccccccccccccccccccccccccccc111111111cccccccccccccccccccccccccccccccccccccccc1111111
    1111111111111111c111cccccccccccccccccc111111111111111111111111111111111111cccccccccccccccccccccccccccccc111111111cccccccccccc111ccccccccccccccccccccccccc1111111
    11111111111111111111ccccccccccccccccccc111111111111111111c1111111111111111cccccccccccccccccccccccccccccc1111111cccccccccccccc111ccccccccccccccccccccccccc1111111
    1111111111111111c1ccccccccccccccccccccc11111111111111111111111111111111111cccccccccccccccccccccccccccccc1111111ccccccccccccccc11cccccecccccccccccccccccc11111111
    111111111111111111ccccccccccccccccccccc111111111111111111111111111111111111ccccccccccccccccccccccccccccc1111111ccccccccccccccc11cccccccccccccccccccccccc11111111
    11111111111111111cccccccccccccccccccccc1111111111111111111111111111111111111cccccccccccccccccccccccccccc111111cccccccccccccccc11ccccccccccccccccccccccc111111111
    11111111111111111ccccccccccccccccccccc111111111111111111111111111111111111111ccccccccccccccccccccccccccc111111cccccccccc11111111ccccccccccccccccccccccccc1111111
    11111111111111111ccccccccccccccccccccc111111111111111111111111111111111111111ccccccccccccccccccccccccccc111111cccccccccc11111111ccccccccccccccccccccccccc1111111
    11111111111111111cccccccccccccccccccccc11111111111111111111111111111111111111cccccccccccccccccccc1cccccc1111ccccccccc1cc11111111cccccccccccccccccccccc1cc1111111
    1111111111111111cccccccccccccccccccccccc111111111111111cc111111111111111111111ccccccccccccccccccc1cccccc1cccccccccccc1c111111111ccccccccccccccccccccccc111111111
    1111111111111111cccccccccccccccccccccccc1111111c1111111cc1111111111111111111111cccccccccccccccccc1cccccccccccccccc11111111111111ccccccccccccccccccccccc111111111
    11111111111111111ccccccccccccccccccccccc1111111c1111111cc1111111111111111111111cccccccccccccccccc1cccccccccccccccc11111111111111ccccccccccccccccccccccc111111111
    11111111111111111ccccccccccccccccccc1c111111111c1111111cc1111111111111111111111ccccccccccccccccc1111cccccccccccccc11111111111111ccccccccccccccccccccccc111111111
    1111111111111111111cccccccccccccccc11c11c11111cc1111111cc1111111111111111111111ccccccccccccccccc1111cccccccccccccc111111111111111cccccccccccccccccccccc111111111
    111111111111111111ccccccccccccccccc11c11c11111cc1111111cc1111111111111111111111ccccccccccccccccc1111cccccccccccccc111111111111111cccccccccccccccccccccc111111111
    11111111111111111cccccccccccccccccc1111ccc111ccc1111111cc1111111111111111111111cccccccecccccccc111111ccccccccccccc111111111111111cccccccccccccccccccccc111111111
    11111111111111111cccccccccccccccccc1111ccc11cccc1111111cc1111111111111111111111cccccccccccccccc111111ccccccccccccc111111111111111cccccccccccccccceccccc111111111
    11111111111111111cccccccccccccccccc1111ccc11cccc1111111cc1111111111111111111111cccccccccccccccc111111ccccccccccccc111111111111111cccccccccccccccccccccc111111111
    11111111111111111cccccccccccccccccc11111ccccccccc111111cc1111111111111111111111ccccccccccccccc1111111ccccccccccccc111111111111111ccccccccccccccccccccccc11111111
    11111111111111111cccccccccccccccccc11111cccccccccc11111cc1111111111111111111111ccccccccccccccc1111111ccccccccccccc11111111111111111cccccccccccccccccccc111111111
    111111111111111111cccccccccccccccc111111cccccccccc11111c11111111111111111111111ccccccccccccccc1111111ccccccccccccc11111111111111111cccccccccccccccccccc111111111
    111111111111111111cccccccccccccccc111111cccccccccc11111c11111111111111111111111ccccccccccccccc1111111ccccccccccccc11111111111111111ccccccccc1cccccccccc111111111
    111111111111111111ccccccccccccccc1111111cccccccccc1111c111111111111111111111111ccccccccccccccc11111111cccccccccccc11111111111111111ccccccccc1cccccccccc111111111
    111111111111111111ccccccccccccccc1111111cccccccccc1111c1111111111111111111111111cccccccccccccc11111111cccccccccccc11111111111111111cccccccc11cccccccccc111111111
    111111111111111111ccccccccccccccc11111111cccccccccc111c1111111111111111111111111cccccccccccccc111111111cccccccccc111111111111111111cccccccc11cccccccccc111111111
    111111111111111111ccccccccccccccc111111111cccccccccc1cc111111111111111111111111111cccccccccccc111111111ccccccccc1111111111111111111cccccccc1111cccccccc111111111
    111111111111111111ccccccdeccccccc111111111cccccccccc1cc111111111111111111111111111ccccccccccc111111111111cccccc111111111111111111111cccccc11111ccccccc1111111111
    111111111111111111ccccccccccccccc111111111cccccccccc1cc111111111111111111111111111ccccccccccc111111111111cccccc111111111111111111111cccc1111111ccccccc1111111111
    111111111111111111ccccccccccccccc111111111cccccccccccc1111111111111111111111111111cccccccccc1111111111111cccccc11111111111111111111111cc1111111cccccccc111111111
    111111111111111111ccccccccccccccc1111111111ccccccccccc1111111111111111111111111111cccccccccc1111111111111ccccc11111111111111111111111ccc1111111ccccccc1111111111
    11111111111111111111ccccccccccccc1111111111cccccccccc11111111111111111111111111111cccccccccc1111111111111cccc111111111111111111111111ccc11111111cccccc1111111111
    11111111111111111111ccccccccccccc1111111111cccccccccc11111111111111111111111111111cccccccccc1111111111111cccc111111111111111111111111ccc11111111ccccc11111111111
    11111111111111111111ccccccccccccc1111111111111ccccccc11111111111111111111111111111ccccccccc111111111111111cc1111111111111111111111111cc111111111cccccc1111111111
    111111111111111111111cccccccccccc1111111111111ccccccc11111111111111111111111111111ccccccccc111111111111111c11111111111111111111111111c11111111111ccccc1111111111
    111111111111111111111cccccccccccc1111111111111ccccccc111111111111111111111111111111ccccccc1111111111111111c11111111111111111111111111c11111111111ccccc1111111111
    111111111111111111111cccccccccccc1111111111111ccccccc111111111111111111111111111111ccccccc1111111111111111111111111111111111111111111c1c111111111cccc11111111111
    111111111111111111111cccccccccccc1111111111111ccccccc111111111111111111111111111111ccccccc1111111111111111111111111111111111111111111c1c111111111ccc111111111111
    111111111111111111111ccccccccccc11111111111111cccccec111111111111111111111111111111ccccccc1111111111111111111111111111111111111111111cc1111111111ccc111111111111
    111111111111111111111ccccccccccc11111111111111ccccccc111111111111111111111111111111ccccccc11111111111111111111111111111111111111111111c1111111111ccc111111111111
    111111111111111111111ccccccccccc11111111111111ccccccc111111111111111111111111111111ccccccc1111111111111111111111111111111111111111111111111111111ccc111111111111
    111111111111111111111ccccccccc1111111111111111ccccccc111111111111111111111111111111ccccccc111111111111111111111111111111111111111111111111111111111c111111111111
    111111111111111111111ccccccccc1111111111111111ccccccc111111111111111111111111111111cccccc111111111111111111111111111111111111111111111111111111111c1111111111111
    111111111111111111111ccccccccc11111111111111111cccccc111111111111111111111111111111cccccc11111111111111111111111111111111111111111111111111111111111111111111111
    11111111111111111111111ccccc1111111111111111111cccccc111111111111111111111111111111ccccc111111111111111111111111111111111111111111111111111111111111111111111111
    11111111111111111111111cccc11111111111111111111ccccc111111111111111111111111111111111ccc111111111111111111111111111111111111111111111111111111111111111111111111
    11111111111111111111111ccccc11111111111111111111cccc111111111111111111111111111111111cc1111111111111111111111111111111111111111111111111111111111111111111111111
    11111111111111111111111ccccc11111111111111111111ccc1111111111111111111111111111111111cc1111111111111111111111111111111111111111111111111111111111111111111111111
    11111111111111111111111cccccc11111111111111111111cc11111111111111111111111111111111111c1111111111111111111111111111111111111111111111111111111111111111111111111
    11111111111111111111111cccccc11111111111111111111cc11111111111111111111111111111111111c1111111111111111111111111111111111111111111111111111111111111111111111111
    11111111111111111111111ccccccccc111111111111111111111111111111111111111111111111111111c1111111111111111111111111111111111111111111111111111111111111111111111111
    11111111111111111111111cccccc1111111111111111111111111111111111111111111111111111111111c111111111111111111111111111111111111111111111111111111111111111111111111
    11111111111111111111111ccccccc1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    11111111111111111111111cccccccc111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    11111111111111111111111cccccccc111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    11111111111111111111111cccccccc111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    1111111111111111111111cccccccccc11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    111111111111111111111ccccccccccc11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    111111111111111111111cccccccccc111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    111111111111111111111ccccccccc1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    111111111111111111111ccccccccc1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    1111111111111111111111cccccccc1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    1111111111111111111111cccccccc1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    `)
info.setLife(5)
let speed = 3000
coolDown = 500
let timeCreation = game.runtime()
ship = sprites.create(img`
    . . . . . . . . . . . . . . . . . . . 
    . . . . . . . . 5 5 5 5 4 b b b . . . 
    . . a a b 1 1 2 8 8 8 8 5 a 8 8 b . . 
    a a b 8 8 e e 2 5 5 5 8 3 a a b b 4 2 
    . a a b 8 d d 2 2 2 2 2 2 2 2 2 2 2 2 
    . . a a b 1 1 3 3 4 2 2 2 2 2 2 2 2 . 
    . . . . 2 2 2 2 2 2 2 3 3 2 2 2 . . . 
    . . 2 2 2 2 2 2 2 2 3 3 2 . . . . . . 
    . . . . . . . . . . . . . . . . . . . 
    `, SpriteKind.Player)
animation.runImageAnimation(
ship,
[img`
    . . . . . . . . . . . . . . . . . . . 
    . . . . . . . . 5 5 5 5 4 b b b . . . 
    . . a a b 1 1 2 8 8 8 8 5 a 8 8 b . . 
    a a b 8 8 e e 2 5 5 5 8 3 a a b b 4 2 
    . a a b 8 d d 2 2 2 2 2 2 2 2 2 2 2 2 
    . . a a b 1 1 3 3 4 2 2 2 2 2 2 2 2 . 
    . . . . 2 2 2 2 2 2 2 3 3 2 2 2 . . . 
    . . 2 2 2 2 2 2 2 2 3 3 2 . . . . . . 
    . . . . . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . . . . . 
    . . . . . . . . 5 5 5 5 4 b b b . . . 
    . . a a b 1 1 2 8 8 8 8 5 a 8 8 b . . 
    . a b b 8 e e 2 5 5 5 8 3 a a b b 4 2 
    a a b 8 8 d d 2 2 2 2 2 2 2 2 2 2 2 2 
    . . a a b 1 1 3 3 4 2 2 2 2 2 2 2 2 . 
    . . . . 2 2 2 2 2 2 2 3 3 2 2 2 . . . 
    . . 2 2 2 2 2 2 2 2 3 3 2 . . . . . . 
    . . . . . . . . . . . . . . . . . . . 
    `],
200,
true
)
screenCenter = sprites.create(img`
    . 
    `, SpriteKind.Screen)
screenCenter.setFlag(SpriteFlag.Ghost, true)
scene.cameraFollowSprite(screenCenter)
screenCenter.setVelocity(15, 0)
intitializeLevel()
ship.setPosition(40, 60)
ship.vx = 15
controller.moveSprite(ship, 80, 80)
game.onUpdate(function () {
    if (screenCenter.x % 16 == 0) {
        if (!(built)) {
            createLevel(screenCenter.x / 16 + 5)
            built = true
        }
    } else {
        built = false
    }
    if (ship.x < screenCenter.x - scene.screenWidth() / 2 + 10) {
        ship.x = screenCenter.x - scene.screenWidth() / 2 + 10
    }
    if (ship.y <= 5 || ship.y >= 115) {
        game.over(false)
    }
    if (screenCenter.x + 80 >= 1020) {
        ship.x = ship.x - 860
        intitializeLevel()
    }
    if (game.runtime() - timeCreation >= speed) {
        if (screenCenter.x + 80 < 1020 - scene.screenWidth()) {
            createEnemies()
            createBonus()
            timeCreation = game.runtime()
        }
    }
    if (game.runtime() - timeAnimation >= Math.round(speed + 3)) {
        animateEnemies()
        timeAnimation = game.runtime()
    }
    destroyEnemies()
})
