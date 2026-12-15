let GROUP = 1
let PIN_X = AnalogPin.P1
let PIN_Y = AnalogPin.P2
let INVERT_X = false
let INVERT_Y = false
let DEADBAND = 80
let MAX_OUT = 255
let center_x = 512
let center_y = 512
function axis(raw: number, center: number, invert: boolean): number {
    let d = raw - center
    if (invert) {
        d = -d
    }
    
    if (Math.abs(d) < DEADBAND) {
        return 0
    }
    
    let sign = d > 0 ? 1 : -1
    let mag = (Math.abs(d) - DEADBAND) * MAX_OUT / (512 - DEADBAND)
    return sign * Math.min(MAX_OUT, mag)
}

function calibrate() {
    
    center_x = pins.analogReadPin(PIN_X)
    center_y = pins.analogReadPin(PIN_Y)
    basic.showIcon(IconNames.Yes)
    basic.pause(300)
    basic.showNumber(GROUP)
}

input.onButtonPressed(Button.A, function on_a() {
    calibrate()
})
input.onButtonPressed(Button.B, function on_b() {
    
    GROUP = GROUP == 1 ? 2 : 1
    radio.setGroup(GROUP)
    basic.showNumber(GROUP)
})
radio.setGroup(GROUP)
basic.showNumber(GROUP)
basic.forever(function on_forever() {
    let x = axis(pins.analogReadPin(PIN_X), center_x, INVERT_X)
    let y = axis(pins.analogReadPin(PIN_Y), center_y, INVERT_Y)
    let l = Math.constrain(y + x, -MAX_OUT, MAX_OUT)
    let r = Math.constrain(y - x, -MAX_OUT, MAX_OUT)
    radio.sendValue("L", Math.round(l))
    radio.sendValue("R", Math.round(r))
    basic.pause(40)
})
