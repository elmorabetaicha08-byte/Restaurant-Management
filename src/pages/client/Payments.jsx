
import { useSelector } from "react-redux";
import {
  FiCreditCard, FiCheckCircle, FiClock, FiXCircle,
  FiArrowUpRight, FiCalendar, FiTrendingUp, FiDollarSign
} from "react-icons/fi";

export default function Payments() {
  const payments = useSelector((state) => state.payments.payments);
  const user = useSelector((state) => state.auth.user);

  const myPayments = payments.filter(
    (payment) => payment.customerEmail === user?.email
  );

  const totalPaid = myPayments
    .filter((payment) => payment.status === "Paid")
    .reduce((sum, payment) => sum + Number(payment.amount), 0);

  const pendingPayments = myPayments.filter(
    (payment) => payment.status === "Pending"
  );

  const failedPayments = myPayments.filter(
    (payment) => payment.status === "Failed"
  );

  const paidPayments = myPayments.filter(
    (payment) => payment.status === "Paid"
  );

  const totalTransactions = myPayments.length;
  const successRate = totalTransactions
    ? Math.round((paidPayments.length / totalTransactions) * 100)
    : 0;

  const formatAmount = (amount) =>
    `${Number(amount).toFixed(2)} MAD`;

  return (
    <>
      <style>{`
        .payments-page {
          color: #263d32;
          max-width: 1450px;
          margin: auto;
        }

        .payments-hero {
          min-height: 250px;
          padding: 40px;
          border-radius: 20px;
          background:
            linear-gradient(110deg, rgba(10,38,31,.97), rgba(16,61,51,.82), rgba(16,61,51,.35)),
            url("https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400") center/cover;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          color: white;
          overflow: hidden;
        }

        .payments-hero span {
          color: #d9bd88;
          font-size: 10px;
          letter-spacing: 3px;
          font-weight: 700;
        }

        .payments-hero h1 {
          font: 42px Georgia, serif;
          color: white;
          margin: 15px 0 10px;
        }

        .payments-hero p {
          color: #e0e8e2;
          font-size: 13px;
          line-height: 1.7;
          margin: 0;
        }

        .payments-hero-icon {
          width: 115px;
          height: 115px;
          border-radius: 50%;
          background: rgba(255,255,255,.12);
          border: 1px solid rgba(255,255,255,.25);
          display: grid;
          place-items: center;
          color: #eadcc8;
          font-size: 48px;
          flex-shrink: 0;
        }

        .payments-summary {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1fr;
          gap: 16px;
          margin: 25px 0 35px;
        }

        .payments-total {
          background: #173f35;
          color: white;
          border-radius: 16px;
          padding: 25px;
          position: relative;
          overflow: hidden;
        }

        .payments-total:after {
          content: "";
          position: absolute;
          width: 150px;
          height: 150px;
          border: 1px solid rgba(255,255,255,.13);
          border-radius: 50%;
          right: -55px;
          top: -65px;
        }

        .payments-total small {
          color: #c8d9d0;
          font-size: 11px;
        }

        .payments-total h2 {
          font: 30px Georgia, serif;
          color: #eadcc8;
          margin: 15px 0;
        }

        .payments-total p {
          color: #b7c8bd;
          font-size: 11px;
          margin: 0;
        }

        .payments-stat {
          background: #fffdf9;
          border: 1px solid #eee8df;
          border-radius: 16px;
          padding: 22px 18px;
        }

        .payments-stat-icon {
          width: 39px;
          height: 39px;
          border-radius: 11px;
          display: grid;
          place-items: center;
          font-size: 18px;
          margin-bottom: 16px;
        }

        .payments-stat small {
          display: block;
          color: #898b82;
          font-size: 11px;
        }

        .payments-stat strong {
          display: block;
          color: #173f35;
          font: 26px Georgia, serif;
          margin-top: 8px;
        }

        .payments-stat.paid .payments-stat-icon {
          background: #e5f2e8;
          color: #287244;
        }

        .payments-stat.pending .payments-stat-icon {
          background: #fff1dc;
          color: #a36c20;
        }

        .payments-stat.failed .payments-stat-icon {
          background: #f9e6e3;
          color: #ae443b;
        }

        .payments-progress-card {
          background: #fffdf9;
          border: 1px solid #eee8df;
          border-radius: 15px;
          padding: 23px;
          margin-bottom: 35px;
        }

        .payments-progress-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }

        .payments-progress-heading h3 {
          font: 20px Georgia, serif;
          color: #173f35;
          margin: 0;
        }

        .payments-progress-heading strong {
          color: #287244;
          font-size: 14px;
        }

        .payments-progress-track {
          height: 9px;
          background: #eee9df;
          border-radius: 20px;
          overflow: hidden;
        }

        .payments-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #173f35, #7fb3a0);
          border-radius: 20px;
          transition: width .4s;
        }

        .payments-progress-card p {
          color: #898b82;
          font-size: 11px;
          margin: 12px 0 0;
        }

        .payments-list-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 18px;
          gap: 12px;
        }

        .payments-list-heading h2 {
          font: 26px Georgia, serif;
          color: #173f35;
          margin: 0;
        }

        .payments-list-heading span {
          color: #898b82;
          font-size: 11px;
        }

        .payments-list {
          display: grid;
          gap: 13px;
        }

        .payment-transaction {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          background: #fffdf9;
          border: 1px solid #eee8df;
          border-radius: 14px;
          padding: 19px 22px;
          transition: .2s;
        }

        .payment-transaction:hover {
          border-color: #c5d5ca;
          transform: translateY(-2px);
          box-shadow: 0 7px 20px rgba(23,63,53,.05);
        }

        .payment-transaction-left {
          display: flex;
          align-items: center;
          gap: 15px;
          min-width: 0;
        }

        .payment-method-icon {
          width: 48px;
          height: 48px;
          border-radius: 13px;
          background: #f0e8d9;
          color: #173f35;
          display: grid;
          place-items: center;
          font-size: 21px;
          flex-shrink: 0;
        }

        .payment-transaction-info h3 {
          color: #173f35;
          font-size: 14px;
          margin: 0 0 7px;
        }

        .payment-transaction-info p {
          color: #929187;
          font-size: 11px;
          margin: 0;
        }

        .payment-transaction-right {
          text-align: right;
          flex-shrink: 0;
        }

        .payment-transaction-right strong {
          display: block;
          color: #173f35;
          font: 19px Georgia, serif;
          margin-bottom: 8px;
        }

        .payment-status {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 6px 10px;
          border-radius: 20px;
          font-size: 10px;
          font-weight: 700;
        }

        .payment-status.paid {
          color: #287244;
          background: #e5f2e8;
        }

        .payment-status.pending {
          color: #9a691e;
          background: #fff1dc;
        }

        .payment-status.failed {
          color: #ae443b;
          background: #f9e6e3;
        }

        .payments-empty {
          text-align: center;
          padding: 60px 20px;
          background: #fffdf9;
          border: 1px solid #eee8df;
          border-radius: 16px;
        }

        .payments-empty-icon {
          width: 65px;
          height: 65px;
          margin: 0 auto 17px;
          border-radius: 50%;
          background: #f0e8d9;
          color: #173f35;
          display: grid;
          place-items: center;
          font-size: 27px;
        }

        .payments-empty h3 {
          color: #173f35;
          font: 25px Georgia, serif;
          margin: 0 0 10px;
        }

        .payments-empty p {
          color: #898b82;
          font-size: 13px;
        }

        @media(max-width: 1000px) {
          .payments-summary {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media(max-width: 600px) {
          .payments-hero {
            padding: 28px 22px;
            min-height: 210px;
          }

          .payments-hero h1 {
            font-size: 32px;
          }

          .payments-hero-icon {
            display: none;
          }

          .payments-summary {
            grid-template-columns: 1fr 1fr;
            gap: 10px;
          }

          .payments-total {
            grid-column: span 2;
          }

          .payments-stat {
            padding: 16px 13px;
          }

          .payment-transaction {
            padding: 15px;
          }

          .payment-transaction-left {
            gap: 10px;
          }

          .payment-method-icon {
            width: 40px;
            height: 40px;
          }

          .payment-transaction-right strong {
            font-size: 15px;
          }
        }
      `}</style>

      <div className="payments-page">
        <section className="payments-hero">
          <div>
            <span>YOUR FINANCIAL SPACE</span>
            <h1>My Payments</h1>
            <p>Every transaction, clearly organized.<br />Track your payments and enjoy a seamless experience.</p>
          </div>
          <div className="payments-hero-icon">
            <FiCreditCard />
          </div>
        </section>

        <section className="payments-summary">
          <div className="payments-total">
            <small>Total Amount Paid</small>
            <h2>{formatAmount(totalPaid)}</h2>
            <p><FiTrendingUp /> &nbsp;Your completed transactions</p>
          </div>

          <div className="payments-stat paid">
            <div className="payments-stat-icon"><FiCheckCircle /></div>
            <small>Successful</small>
            <strong>{paidPayments.length}</strong>
          </div>

          <div className="payments-stat pending">
            <div className="payments-stat-icon"><FiClock /></div>
            <small>Pending</small>
            <strong>{pendingPayments.length}</strong>
          </div>

          <div className="payments-stat failed">
            <div className="payments-stat-icon"><FiXCircle /></div>
            <small>Failed</small>
            <strong>{failedPayments.length}</strong>
          </div>
        </section>

        <section className="payments-progress-card">
          <div className="payments-progress-heading">
            <h3>Payment Success Rate</h3>
            <strong>{successRate}%</strong>
          </div>
          <div className="payments-progress-track">
            <div className="payments-progress-fill" style={{ width: `${successRate}%` }} />
          </div>
          <p>{paidPayments.length} successful payments out of {totalTransactions} total transactions.</p>
        </section>

        <div className="payments-list-heading">
          <h2>Transaction History</h2>
          <span>{totalTransactions} transactions</span>
        </div>

        {myPayments.length === 0 ? (
          <div className="payments-empty">
            <div className="payments-empty-icon"><FiDollarSign /></div>
            <h3>No Transactions Yet</h3>
            <p>Your payment history will appear here after your first order.</p>
          </div>
        ) : (
          <div className="payments-list">
            {myPayments.map((payment) => (
              <article className="payment-transaction" key={payment.id}>
                <div className="payment-transaction-left">
                  <div className="payment-method-icon">
                    <FiCreditCard />
                  </div>
                  <div className="payment-transaction-info">
                    <h3>{payment.order}</h3>
                    <p><FiCalendar /> &nbsp;{payment.date} &nbsp;·&nbsp; {payment.method}</p>
                  </div>
                </div>

                <div className="payment-transaction-right">
                  <strong>{formatAmount(payment.amount)}</strong>
                  <span className={`payment-status ${payment.status.toLowerCase()}`}>
                    {payment.status === "Paid" ? <FiCheckCircle /> : payment.status === "Pending" ? <FiClock /> : <FiXCircle />}
                    {payment.status}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
