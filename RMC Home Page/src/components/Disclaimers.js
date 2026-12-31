export default function Disclaimers() {
  return (
    <section style={{ padding: '4rem 2rem', background: '#e2e8f0', color: '#475569', fontSize: '0.9rem' }}>
      <div className="container">
        <h4 style={{ marginBottom: '1rem', color: '#334155' }}>FDA & Compounding Disclaimers</h4>
        <ol style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <li>The FDA does not verify the safety, effectiveness, or quality of compounded drugs offered at our clinic.</li>
          <li>As an alternative to FDA-approved branded products, where appropriate, a provider may prescribe a compounded drug, which is prepared by a state-licensed sterile compounding pharmacy partner. Although compounded drugs are permitted to be prescribed under federal law, they are not FDA-approved and do not undergo safety, effectiveness, or manufacturing review.</li>
          <li>*Claims of personalization and potential reduction in side effects are based on the ability of compounding to customize treatment for individual needs. These benefits are not guaranteed. Side effects may still occur and vary by patient.</li>
          <li>*Compounded medications offered through this service are prescribed on an individual basis by a licensed healthcare provider. While some patients may experience weight loss or other benefits, results are not guaranteed. Outcomes depend on a variety of factors including, but not limited to, patient health status, genetics, lifestyle, diet, and exercise. Neither the prescribing provider nor the pharmacy makes any promise or warranty of specific results.</li>
        </ol>
      </div>
    </section>
  );
}
