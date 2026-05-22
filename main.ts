function MvRoids () {
    for (let R of Roids) {
        R.move(1)
        R.ifOnEdgeBounce()
    }
}
input.onButtonPressed(Button.A, function () {
    Ship.change(LedSpriteProperty.X, -1)
})
function MkRoids () {
    if (Roids.length < 6) {
        A = game.createSprite(randint(0, 4), randint(0, 4))
        A.set(LedSpriteProperty.Direction, randint(0, 359))
        Roids.push(A)
    }
}
input.onButtonPressed(Button.AB, function () {
    for (let index = 0; index < 4; index++) {
        Ship.move(1)
        for (let value of Roids) {
            if (Ship.isTouching(value)) {
                game.removeLife(1)
            }
        }
    }
    Ship.turn(Direction.Right, 180)
    MkRoids()
    game.addScore(randint(3, 7))
})
input.onButtonPressed(Button.B, function () {
    Ship.change(LedSpriteProperty.X, 1)
})
let A: game.LedSprite = null
let Ship: game.LedSprite = null
let Roids: game.LedSprite[] = []
Roids = []
MkRoids()
Ship = game.createSprite(2, 4)
Ship.turn(Direction.Right, 270)
game.setLife(5)
basic.forever(function () {
    MvRoids()
    basic.pause(200)
})
