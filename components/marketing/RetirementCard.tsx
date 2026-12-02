import CashFlowChart from "./CashFlowChart";

// The retirement cash-flow card, as clients will see it in the app.
export default function RetirementCard({ children }: { children?: React.ReactNode }) {
  return (
    <div className="dash">
      <div className="dash-top">
        <div className="t">Retirement cash flow · Ages 62–90</div>
        <div className="pill">Spending goal covered</div>
      </div>
      <div className="cf-stats">
        <div><small>Year-one spending</small><b>$100k / yr</b></div>
        <div><small>Retire at</small><b>62</b></div>
        <div><small>Shortfall years</small><b>0</b></div>
      </div>
      <CashFlowChart />
      <div className="legend">
        <span><i style={{ background: "#0E5E5A" }} />Portfolio</span>
        <span><i style={{ background: "#D9A441" }} />Social Security</span>
        <span><i style={{ background: "#8DBFB9" }} />Part-time income</span>
        <span><i className="ln" />Spending goal</span>
      </div>
      {children}
    </div>
  );
}
