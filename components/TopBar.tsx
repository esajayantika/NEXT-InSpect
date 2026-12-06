const TopBar = () => {
  return (
    <>
      <header className="flex flex-col lg:flex-row lg:justify-between sticky top-0 z-50 gap-2 px-4 py-3 lg:h-topbar lg:items-center lg:px-8 lg:py-0 bg-surface border-b border-line">
        <div className="text-label-field font-bold">/Dashboard</div>
        <div className="flex justify-between lg:items-center gap-3">
          <div className="text-label-field">03 Des 2026</div>
          <div className="px-1 py-1 text-table-header border-0 rounded-badge text-action bg-surface-selected">SO-000345</div>
        </div>
      </header>
    </>
  );
};

export default TopBar;
