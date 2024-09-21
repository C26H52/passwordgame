import React from "react";
import Rule from "../Rule";

function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

export default class RulePrimeLength extends Rule {
    constructor() {
        super("您的密码长度必须是质数。");
        this.renderItem = ({ pswd }) => {
            return <PrimeLengthDisplay pswd={pswd} />;
        }
    }

    check = (txt) => {
        return isPrime(txt.length);
    }
}

function PrimeLengthDisplay({ pswd }) {
    const length = pswd.length;
    const isPrimeLength = isPrime(length);
}

function findNearestPrimes(num) {
    let lower = num - 1;
    let upper = num + 1;

    while (!isPrime(lower)) lower--;
    while (!isPrime(upper)) upper++;

    return [lower, upper];
}
