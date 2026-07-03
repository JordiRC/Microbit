function actualizarTermometro () {
    temperatura = input.temperature()
    if (modo == 1) {
        // INVIERNO
        leds = Math.constrain(Math.idiv(temperatura + 0, 2), 0, 10)
    } else if (modo == 2) {
        // VERANO
        leds = Math.constrain(Math.idiv(temperatura - 18, 2), 0, 10)
    }
    tira.clear()
    for (let i = 0; i <= leds - 1; i++) {
        if (modo == 1) {
            tira.setPixelColor(i, neopixel.colors(NeoPixelColors.Blue))
        }
        if (modo == 2) {
            tira.setPixelColor(i, neopixel.colors(NeoPixelColors.Red))
        }
    }
    tira.show()
}
input.onButtonPressed(Button.A, function () {
    modo = 1
    basic.showLeds(`
        # . # . #
        . # # # .
        # # . # #
        . # # # .
        # . # . #
        `)
    basic.pause(1000)
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    modo = 2
    basic.showLeds(`
        . # . # .
        # . . . #
        . . # . .
        # . . . #
        . # . # .
        `)
    basic.pause(1000)
    basic.clearScreen()
})
let leds = 0
let temperatura = 0
let tira: neopixel.Strip = null
let modo = 0
modo = 1
tira = neopixel.create(DigitalPin.P0, 10, NeoPixelMode.RGB)
tira.setBrightness(40)
basic.forever(function () {
    actualizarTermometro()
    if (input.soundLevel() > 180) {
        basic.showNumber(temperatura)
        basic.pause(1000)
    } else {
        if (modo == 1) {
        	
        }
        if (modo == 2) {
        	
        }
    }
})
