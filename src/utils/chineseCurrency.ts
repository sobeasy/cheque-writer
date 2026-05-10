const digits = ['零', '壹', '貳', '叁', '肆', '伍', '陸', '柒', '捌', '玖'];
const units = ['', '拾', '佰', '仟'];
const bigUnits = ['', '萬', '億', '兆', '京', '垓', '秭', '穰', '溝', '澗', '正', '載'];

export function numberToChinese(num: number | string): string {
  const n = typeof num === 'string' ? parseFloat(num) : num;
  if (isNaN(n) || n < 0) return '';
  if (n === 0) return '零';

  const intPart = Math.floor(n);
  const str = intPart.toString();
  const len = str.length;
  let result = '';
  let zeroFlag = false;

  for (let i = 0; i < len; i++) {
    const digit = parseInt(str[i]);
    const pos = len - 1 - i;
    const unitIndex = Math.floor(pos / 4);
    const unitPos = pos % 4;

    if (digit !== 0) {
      if (zeroFlag && unitPos === 0) {
        result += '零';
      }
      if (digit !== 0) {
        result += digits[digit] + units[unitPos];
      }
      zeroFlag = false;
    } else {
      zeroFlag = true;
      if (unitPos === 0 && i < len - 1) {
        result += bigUnits[unitIndex];
      }
    }
  }

  result = result.replace(/零+/g, '零').replace(/零$/, '');
  if (result.startsWith('壹拾')) {
    result = result.slice(1);
  }

  return result;
}

export function formatHongKongDate(date: Date): string {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  return `${year}年${month}月${day}日`;
}

export function formatHongKongDateShort(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  return `${year}/${month}/${day}`;
}

export function validateChequeAmount(amount: number): boolean {
  return amount > 0 && amount < 1000000000000;
}

export function formatAmountWithCommas(amount: number): string {
  return amount.toLocaleString('en-HK', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}