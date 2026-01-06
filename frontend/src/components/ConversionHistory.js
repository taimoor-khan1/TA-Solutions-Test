import React from 'react';
import './ConversionHistory.css';

const ConversionHistory = ({ history }) => {
// eslint-disable-next-line no-unused-vars
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  if (history.length === 0) {
    return (
      <div className="card shadow-sm mt-4">
        <div className="card-header bg-secondary text-white">
          <h2 className="h5 mb-0">Conversion History</h2>
        </div>
        <div className="card-body text-center py-5">
          <p className="text-muted mb-0">No conversion history yet. Start converting currencies!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card shadow-sm mt-4">
      <div className="card-header bg-secondary text-white">
        <h2 className="h5 mb-0">Conversion History</h2>
      </div>
      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th scope="col">Date & Time</th>
                <th scope="col">From</th>
                <th scope="col">To</th>
                <th scope="col">Amount</th>
                <th scope="col">Result</th>
                <th scope="col">Rate</th>
                <th scope="col">Type</th>
              </tr>
            </thead>
            <tbody>
              {history.map((entry) => (
                <tr key={entry.id}>
                  <td className="text-nowrap">{formatDate(entry.timestamp)}</td>
                  <td>
                    <span className="badge bg-primary">{entry.fromCurrency}</span>
                  </td>
                  <td>
                    <span className="badge bg-success">{entry.toCurrency}</span>
                  </td>
                  <td>
                    {entry.amount.toLocaleString('en-US', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </td>
                  <td className="fw-bold text-success">
                    {entry.convertedAmount.toLocaleString('en-US', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </td>
                  <td className="text-muted small">
                    {entry.rate.toFixed(4)}
                  </td>
                  <td>
                    {entry.isHistorical ? (
                      <span className="badge bg-info">
                        Historical ({new Date(entry.date).toLocaleDateString()})
                      </span>
                    ) : (
                      <span className="badge bg-secondary">Current</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ConversionHistory;

