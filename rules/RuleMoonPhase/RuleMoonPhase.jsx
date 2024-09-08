import Rule from "../Rule";
/*
 (c) 2011-2015, Vladimir Agafonkin
 SunCalc is a JavaScript library for calculating sun/moon position and light phases.
 https://github.com/mourner/suncalc
*/
export default class RuleMoonPhase extends Rule{
    constructor(){
        super("您的密码必须包含当前时间的月相emoji。");
    }
    check = (txt) => {
        let moonPhase = getMoonIllumination(new Date());
        let moonEmoji = [];
        if(moonPhase == 0){
            moonEmoji = ['🌑','🌚'];
        }else if(moonPhase < 0.25){
            moonEmoji = ['🌒'];
        }else if(moonPhase == 0.25){
            moonEmoji = ['🌓','🌛'];
        }else if(moonPhase < 0.5){
            moonEmoji = ['🌔'];
        }else if(moonPhase == 0.5){
            moonEmoji = ['🌕','🌝'];
        }else if(moonPhase < 0.75){
            moonEmoji = ['🌖'];
        }else if(moonPhase == 0.75){
            moonEmoji = ['🌗','🌜'];
        }else if(moonPhase > 0.75){
            moonEmoji = ['🌘'];}
        let r = new RegExp(`(?:${moonEmoji.join('|')})`);
        return r.test(txt);
        }
}

var PI   = Math.PI,
    sin  = Math.sin,
    cos  = Math.cos,
    tan  = Math.tan,
    asin = Math.asin,
    atan = Math.atan2,
    acos = Math.acos,
    rad  = PI / 180;

var dayMs = 1000 * 60 * 60 * 24,
    J1970 = 2440588,
    J2000 = 2451545;

var e = rad * 23.4397; // obliquity of the Earth

function solarMeanAnomaly(d) { return rad * (357.5291 + 0.98560028 * d); }

function rightAscension(l, b) { return atan(sin(l) * cos(e) - tan(b) * sin(e), cos(l)); }

function declination(l, b)    { return asin(sin(b) * cos(e) + cos(b) * sin(e) * sin(l)); }

function eclipticLongitude(M) {

    var C = rad * (1.9148 * sin(M) + 0.02 * sin(2 * M) + 0.0003 * sin(3 * M)), // equation of center
        P = rad * 102.9372; // perihelion of the Earth

    return M + C + P + PI;
}

function toJulian(date) { return date.valueOf() / dayMs - 0.5 + J1970; }

function toDays(date)   { return toJulian(date) - J2000; }

function sunCoords(d) {

    var M = solarMeanAnomaly(d),
        L = eclipticLongitude(M);

    return {
        dec: declination(L, 0),
        ra: rightAscension(L, 0)
    };
}

function moonCoords(d) { // geocentric ecliptic coordinates of the moon

    var L = rad * (218.316 + 13.176396 * d), // ecliptic longitude
        M = rad * (134.963 + 13.064993 * d), // mean anomaly
        F = rad * (93.272 + 13.229350 * d),  // mean distance

        l  = L + rad * 6.289 * sin(M), // longitude
        b  = rad * 5.128 * sin(F),     // latitude
        dt = 385001 - 20905 * cos(M);  // distance to the moon in km

    return {
        ra: rightAscension(l, b),
        dec: declination(l, b),
        dist: dt
    };
}

function getMoonIllumination(date) {
    var d = toDays(date || new Date()),
    s = sunCoords(d),
    m = moonCoords(d),
    
    sdist = 149598000, // distance from Earth to Sun in km
    
    phi = acos(sin(s.dec) * sin(m.dec) + cos(s.dec) * cos(m.dec) * cos(s.ra - m.ra)),
    inc = atan(sdist * sin(phi), m.dist - sdist * cos(phi)),
    angle = atan(cos(s.dec) * sin(s.ra - m.ra), sin(s.dec) * cos(m.dec) - cos(s.dec) * sin(m.dec) * cos(s.ra - m.ra));
    
    return 0.5 + 0.5 * inc * (angle < 0 ? -1 : 1) / Math.PI
}