import { useState, useEffect } from 'react';
import {
  numberToChinese,
  formatHongKongDate,
  formatHongKongDateShort,
  formatAmountWithCommas
} from './utils/chineseCurrency';

interface ChequeData {
  payee: string;
  amount: string;
  date: string;
  amountChinese: string;
  amountFormatted: string;
}

function ChequePreview({ data }: { data: ChequeData }) {
  return (
    <div className="cheque-preview">
      <div className="cheque-header">
        <div className="bank-logo">🏦 香港支票</div>
        <div className="cheque-date">{data.date}</div>
      </div>
      <div className="cheque-body">
        <div className="cheque-row">
          <span className="label">日期:</span>
          <span className="value">{data.date}</span>
        </div>
        <div className="cheque-row payee-row">
          <span className="label">付予:</span>
          <span className="value payee-name">{data.payee || '________________'}</span>
        </div>
        <div className="cheque-row amount-row">
          <span className="label">港幣:</span>
          <span className="value amount-number">${data.amountFormatted || '0.00'}</span>
        </div>
        <div className="cheque-row chinese-row">
          <span className="label">大寫:</span>
          <span className="value chinese-amount">
            {data.amountChinese || '零元整'}
          </span>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [payee, setPayee] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(formatHongKongDateShort());
  const [chequeData, setChequeData] = useState<ChequeData>({
    payee: '',
    amount: '',
    date: formatHongKongDate(new Date()),
    amountChinese: '',
    amountFormatted: ''
  });

  useEffect(() => {
    const num = parseFloat(amount) || 0;
    const chinese = numberToChinese(num);
    const formatted = formatAmountWithCommas(num);

    setChequeData({
      payee,
      amount,
      date: formatHongKongDate(new Date(date)),
      amountChinese: chinese + '元整',
      amountFormatted: formatted
    });
  }, [payee, amount, date]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📝 香港支票填寫器</h1>
        <p className="subtitle">Hong Kong Cheque Writer</p>
      </header>

      <main className="app-main">
        <div className="form-section">
          <h2>填寫支票</h2>

          <div className="form-group">
            <label htmlFor="payee">受款人 (Payee)</label>
            <input
              id="payee"
              type="text"
              value={payee}
              onChange={(e) => setPayee(e.target.value)}
              placeholder="請輸入受款人姓名"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="amount">金額 (Amount)</label>
            <input
              id="amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              min="0"
              step="0.01"
              className="form-input"
            />
            {amount && parseFloat(amount) > 0 && (
              <span className="amount-hint">
                港幣 {formatAmountWithCommas(parseFloat(amount))}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="date">日期 (Date)</label>
            <input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="form-input"
            />
            <span className="date-hint">
              {formatHongKongDate(new Date(date))}
            </span>
          </div>

          {amount && parseFloat(amount) > 0 && (
            <div className="chinese-display">
              <label>大寫金額</label>
              <div className="chinese-amount-display">
                港幣 {numberToChinese(parseFloat(amount))} 元整
              </div>
            </div>
          )}

          <div className="button-group">
            <button onClick={handlePrint} className="btn btn-primary">
              🖨️ 打印支票
            </button>
            <button
              onClick={() => {
                setPayee('');
                setAmount('');
                setDate(formatHongKongDateShort());
              }}
              className="btn btn-secondary"
            >
              🔄 清除
            </button>
          </div>
        </div>

        <div className="preview-section">
          <h2>支票預覽</h2>
          <ChequePreview data={chequeData} />
        </div>
      </main>

      <footer className="app-footer">
        <p>© 2025 香港支票填寫器 | HK Cheque Writer</p>
        <p className="disclaimer">
          提示：請在打印後仔細核對所有資料，確認無誤後簽署。
        </p>
      </footer>
    </div>
  );
}

export default App;