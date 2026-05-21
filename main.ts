function MvRoids () {
    for (let R of Roids) {
        R.move(1)
        R.ifOnEdgeBounce()
    }
}
function MkRoids () {
    Roids = []
    for (let index = 0; index < 4; index++) {
        A = game.createSprite(randint(0, 4), randint(0, 4))
        A.set(LedSpriteProperty.Direction, randint(0, 359))
        Roids.push(A)
    }
}
let A: game.LedSprite = null
let Roids: game.LedSprite[] = []
MkRoids()
basic.forever(function () {
    MvRoids()
    basic.pause(200)
})
