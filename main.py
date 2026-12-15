GROUP = 1
PIN_X = AnalogPin.P1
PIN_Y = AnalogPin.P2
INVERT_X = False
INVERT_Y = False
DEADBAND = 80
MAX_OUT = 255

center_x = 512
center_y = 512

def axis(raw, center, invert):
    d = raw - center
    if invert:
        d = -d
    if abs(d) < DEADBAND:
        return 0
    sign = 1 if d > 0 else -1
    mag = (abs(d) - DEADBAND) * MAX_OUT / (512 - DEADBAND)
    return sign * Math.min(MAX_OUT, mag)

def calibrate():
    global center_x, center_y
    center_x = pins.analog_read_pin(PIN_X)
    center_y = pins.analog_read_pin(PIN_Y)
    basic.show_icon(IconNames.YES)
    basic.pause(300)
    basic.show_number(GROUP)

def on_a():
    calibrate()
input.on_button_pressed(Button.A, on_a)

def on_b():
    global GROUP
    GROUP = 2 if GROUP == 1 else 1
    radio.set_group(GROUP)
    basic.show_number(GROUP)
input.on_button_pressed(Button.B, on_b)

radio.set_group(GROUP)
basic.show_number(GROUP)

def on_forever():
    x = axis(pins.analog_read_pin(PIN_X), center_x, INVERT_X)
    y = axis(pins.analog_read_pin(PIN_Y), center_y, INVERT_Y)
    l = Math.constrain(y + x, -MAX_OUT, MAX_OUT)
    r = Math.constrain(y - x, -MAX_OUT, MAX_OUT)
    radio.send_value("L", Math.round(l))
    radio.send_value("R", Math.round(r))
    basic.pause(40)
basic.forever(on_forever)