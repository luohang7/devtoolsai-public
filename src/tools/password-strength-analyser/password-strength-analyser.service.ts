import _ from 'lodash';

export { formatCrackDuration, getPasswordCrackTimeEstimation, getCharsetLength };

function prettifyExponentialNotation(exponentialNotation: number) {
  const [base, exponent] = exponentialNotation.toString().split('e');
  const baseAsNumber = Number.parseFloat(base);
  const prettyBase = baseAsNumber % 1 === 0 ? baseAsNumber.toLocaleString() : baseAsNumber.toFixed(2);
  return exponent ? `${prettyBase}e${exponent}` : prettyBase;
}

function formatCrackDuration({
  seconds,
  locale = 'en',
}: {
  seconds: number
  locale?: string
}) {
  const isZh = locale === 'zh';

  if (seconds <= 0.001) {
    return isZh ? '立即' : 'Instantly';
  }

  if (seconds <= 1) {
    return isZh ? '不到 1 秒' : 'Less than a second';
  }

  const timeUnits = [
    { unit: 'millenium', zh: '千年', secondsInUnit: 31536000000, format: prettifyExponentialNotation, plural: 'millennia' },
    { unit: 'century', zh: '世纪', secondsInUnit: 3153600000, plural: 'centuries' },
    { unit: 'decade', zh: '十年', secondsInUnit: 315360000, plural: 'decades' },
    { unit: 'year', zh: '年', secondsInUnit: 31536000, plural: 'years' },
    { unit: 'month', zh: '个月', secondsInUnit: 2592000, plural: 'months' },
    { unit: 'week', zh: '周', secondsInUnit: 604800, plural: 'weeks' },
    { unit: 'day', zh: '天', secondsInUnit: 86400, plural: 'days' },
    { unit: 'hour', zh: '小时', secondsInUnit: 3600, plural: 'hours' },
    { unit: 'minute', zh: '分钟', secondsInUnit: 60, plural: 'minutes' },
    { unit: 'second', zh: '秒', secondsInUnit: 1, plural: 'seconds' },
  ];

  return _.chain(timeUnits)
    .map(({ unit, zh, secondsInUnit, plural, format = _.identity }) => {
      const quantity = Math.floor(seconds / secondsInUnit);
      seconds %= secondsInUnit;

      if (quantity <= 0) {
        return undefined;
      }

      const formattedQuantity = format(quantity);
      if (isZh) {
        return `${formattedQuantity} ${zh}`;
      }
      return `${formattedQuantity} ${quantity > 1 ? plural : unit}`;
    })
    .compact()
    .take(2)
    .join(isZh ? '，' : ', ')
    .value();
}

function getPasswordCrackTimeEstimation({ password, guessesPerSecond = 1e9 }: { password: string; guessesPerSecond?: number }) {
  const charsetLength = getCharsetLength({ password });
  const passwordLength = password.length;

  const entropy = password === '' ? 0 : Math.log2(charsetLength) * passwordLength;

  const secondsToCrack = 2 ** entropy / guessesPerSecond;

  const crackDurationFormatted = formatCrackDuration({ seconds: secondsToCrack, locale: 'en' });

  const score = Math.min(entropy / 128, 1);

  return {
    entropy,
    charsetLength,
    passwordLength,
    crackDurationFormatted,
    secondsToCrack,
    score,
  };
}

function getCharsetLength({ password }: { password: string }) {
  const hasLowercase = /[a-z]/.test(password);
  const hasUppercase = /[A-Z]/.test(password);
  const hasDigits = /\d/.test(password);
  const hasSpecialChars = /\W|_/.test(password);

  let charsetLength = 0;

  if (hasLowercase) {
    charsetLength += 26;
  }
  if (hasUppercase) {
    charsetLength += 26;
  }
  if (hasDigits) {
    charsetLength += 10;
  }
  if (hasSpecialChars) {
    charsetLength += 32;
  }

  return charsetLength;
}
