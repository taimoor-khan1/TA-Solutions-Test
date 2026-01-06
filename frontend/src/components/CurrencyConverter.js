import React, { useState, useEffect } from 'react';
import { currencyService } from '../services/currencyService';
import { storageService } from '../utils/storage';
import ConversionHistory from './ConversionHistory';
import './CurrencyConverter.css';

const CurrencyConverter = () => {
  const [currencies, setCurrencies] = useState({});
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [amount, setAmount] = useState('');
  const [convertedAmount, setConvertedAmount] = useState('');
  const [rate, setRate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingCurrencies, setLoadingCurrencies] = useState(true);
  const [error, setError] = useState(null);
  const [useHistorical, setUseHistorical] = useState(false);
  const [historicalDate, setHistoricalDate] = useState('');
  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadCurrencies();
    loadHistory();
  }, []);

  const loadCurrencies = async () => {
    try {
      setLoadingCurrencies(true);
      const data = await currencyService.getCurrencies();
      setCurrencies(data.data || {});
    } catch (err) {
      setError('Failed to load currencies. Please try again later.');
      console.error('Error loading currencies:', err);
    } finally {
      setLoadingCurrencies(false);
    }
  };

  const loadHistory = () => {
    const savedHistory = storageService.getHistory();
    setHistory(savedHistory);
  };

  const handleConvert = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    if (fromCurrency === toCurrency) {
      setError('Please select different currencies');
      return;
    }

    if (useHistorical && !historicalDate) {
      setError('Please select a date for historical conversion');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const date = useHistorical ? historicalDate : null;
      const result = await currencyService.convertCurrency(
        parseFloat(amount),
        fromCurrency,
        toCurrency,
        date
      );

      setConvertedAmount(result.convertedAmount.toFixed(2));
      setRate(result.rate);

      // Save to history
      const conversionEntry = {
        amount: parseFloat(amount),
        fromCurrency,
        toCurrency,
        convertedAmount: result.convertedAmount,
        rate: result.rate,
        date: result.date,
        isHistorical: useHistorical,
      };

      const newEntry = storageService.addConversion(conversionEntry);
      setHistory(prev => [newEntry, ...prev.slice(0, 99)]);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Conversion failed. Please try again.');
      setConvertedAmount('');
      setRate(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSwapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };
  
// eslint-disable-next-line no-unused-vars
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const currencyOptions = Object.entries(currencies).map(([code, data]) => (
    <option key={code} value={code}>
      {code} - {data.name || code}
    </option>
  ));

  const maxDate = new Date().toISOString().split('T')[0];
  const minDate = '2000-01-01';

  return (
    <div className="currency-converter-container">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-8">
            <div className="card shadow-sm">
              <div className="card-header bg-primary text-white">
                <h1 className="h3 mb-0 text-center">Currency Converter</h1>
              </div>
              <div className="card-body p-4">
                {loadingCurrencies ? (
                  <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading currencies...</span>
                    </div>
                    <p className="mt-3 text-muted">Loading available currencies...</p>
                  </div>
                ) : (
                  <>
                    <div className="mb-4">
                      <label htmlFor="amount" className="form-label fw-bold">
                        Amount
                      </label>
                      <input
                        type="number"
                        className="form-control form-control-lg"
                        id="amount"
                        placeholder="Enter amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        min="0"
                        step="0.01"
                      />
                    </div>

                    <div className="row mb-3">
                      <div className="col-12 col-md-5 mb-3 mb-md-0">
                        <label htmlFor="fromCurrency" className="form-label fw-bold">
                          From
                        </label>
                        <select
                          className="form-select form-select-lg"
                          id="fromCurrency"
                          value={fromCurrency}
                          onChange={(e) => setFromCurrency(e.target.value)}
                        >
                          {currencyOptions}
                        </select>
                      </div>

                      <div className="col-12 col-md-2 d-flex align-items-end justify-content-center mb-3 mb-md-0">
                        <button
                          type="button"
                          className="btn btn-outline-secondary btn-lg swap-btn"
                          onClick={handleSwapCurrencies}
                          aria-label="Swap currencies"
                        >
                          ⇄
                        </button>
                      </div>

                      <div className="col-12 col-md-5">
                        <label htmlFor="toCurrency" className="form-label fw-bold">
                          To
                        </label>
                        <select
                          className="form-select form-select-lg"
                          id="toCurrency"
                          value={toCurrency}
                          onChange={(e) => setToCurrency(e.target.value)}
                        >
                          {currencyOptions}
                        </select>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="useHistorical"
                          checked={useHistorical}
                          onChange={(e) => setUseHistorical(e.target.checked)}
                        />
                        <label className="form-check-label" htmlFor="useHistorical">
                          Use historical exchange rate
                        </label>
                      </div>
                      {useHistorical && (
                        <div className="mt-3">
                          <label htmlFor="historicalDate" className="form-label fw-bold">
                            Select Date
                          </label>
                          <input
                            type="date"
                            className="form-control"
                            id="historicalDate"
                            value={historicalDate}
                            onChange={(e) => setHistoricalDate(e.target.value)}
                            max={maxDate}
                            min={minDate}
                          />
                          <small className="form-text text-muted">
                            Select a date between {minDate} and today
                          </small>
                        </div>
                      )}
                    </div>

                    {error && (
                      <div className="alert alert-danger" role="alert">
                        {error}
                      </div>
                    )}

                    <button
                      type="button"
                      className="btn btn-primary btn-lg w-100 mb-3"
                      onClick={handleConvert}
                      disabled={loading || !amount}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Converting...
                        </>
                      ) : (
                        'Convert'
                      )}
                    </button>

                    {convertedAmount && rate && (
                      <div className="result-card p-4 mb-4">
                        <div className="text-center">
                          <h2 className="display-6 mb-3">
                            {parseFloat(amount).toLocaleString('en-US', {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}{' '}
                            {fromCurrency} =
                          </h2>
                          <h1 className="display-4 text-primary mb-3">
                            {parseFloat(convertedAmount).toLocaleString('en-US', {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}{' '}
                            {toCurrency}
                          </h1>
                          <p className="text-muted mb-0">
                            Exchange Rate: 1 {fromCurrency} = {rate.toFixed(4)} {toCurrency}
                          </p>
                          {useHistorical && (
                            <p className="text-muted small mt-2">
                              Historical rate for {new Date(historicalDate).toLocaleDateString()}
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>

            <ConversionHistory history={history} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrencyConverter;

