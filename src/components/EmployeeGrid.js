import { useMemo, useRef, useCallback, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import { AllCommunityModule, themeQuartz } from "ag-grid-community";

/* ───── Custom Cell Renderers ───── */

const NameCellRenderer = (params) => {
  const initials =
    (params.data.firstName?.[0] || "") + (params.data.lastName?.[0] || "");
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <div
        style={{
          width: 30,
          height: 30,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 11,
          fontWeight: 700,
          flexShrink: 0,
        }}
      >
        {initials}
      </div>
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.3 }}>
        <span style={{ fontWeight: 600, fontSize: 13 }}>
          {params.data.firstName} {params.data.lastName}
        </span>
        <span style={{ fontSize: 11, color: "#94a3b8" }}>
          {params.data.email}
        </span>
      </div>
    </div>
  );
};

const StatusCellRenderer = (params) => {
  const active = params.value;
  return (
    <span
      style={{
        padding: "2px 10px",
        borderRadius: "12px",
        fontSize: 12,
        fontWeight: 600,
        backgroundColor: active ? "#d1fae5" : "#fee2e2",
        color: active ? "#065f46" : "#991b1b",
        display: "inline-block",
        lineHeight: "20px",
      }}
    >
      {active ? "Active" : "Inactive"}
    </span>
  );
};

const RatingRenderer = (params) => {
  const value = params.value;
  const pct = (value / 5) * 100;
  const barColor =
    value >= 4.5 ? "#10b981" : value >= 4.0 ? "#6366f1" : value >= 3.5 ? "#f59e0b" : "#ef4444";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, width: "100%" }}>
      <div
        style={{
          flex: 1,
          height: 6,
          backgroundColor: "#e5e7eb",
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            backgroundColor: barColor,
            borderRadius: 3,
            transition: "width 0.3s ease",
          }}
        />
      </div>
      <span style={{ fontSize: 12, color: "#6b7280", minWidth: 28, textAlign: "right" }}>
        {value}
      </span>
    </div>
  );
};

const SkillsRenderer = (params) => {
  const skills = params.value || [];
  return (
    <div style={{ display: "flex", gap: 4, flexWrap: "wrap", alignItems: "center" }}>
      {skills.map((skill) => (
        <span
          key={skill}
          style={{
            padding: "1px 8px",
            borderRadius: 10,
            fontSize: 11,
            fontWeight: 500,
            backgroundColor: "#eef2ff",
            color: "#4338ca",
            whiteSpace: "nowrap",
          }}
        >
          {skill}
        </span>
      ))}
    </div>
  );
};

const currencyFormatter = (params) =>
  params.value != null ? `$${params.value.toLocaleString()}` : "";

const dateFormatter = (params) => {
  if (!params.value) return "";
  const d = new Date(params.value);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

/* ───── Theme ───── */

const customTheme = themeQuartz.withParams({
  backgroundColor: "#ffffff",
  headerBackgroundColor: "#f8fafc",
  headerTextColor: "#334155",
  oddRowBackgroundColor: "#fafbfc",
  borderColor: "#e2e8f0",
  fontFamily:
    "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  fontSize: 13,
  headerFontSize: 12,
  headerFontWeight: 600,
  rowBorder: { color: "#f1f5f9", style: "solid", width: 1 },
  cellHorizontalPaddingScale: 1.2,
  rowHeight: 52,
  headerHeight: 44,
});

/* ───── Grid Component ───── */

function EmployeeGrid({ data }) {
  const gridRef = useRef();
  const [quickFilter, setQuickFilter] = useState("");

  const columnDefs = useMemo(
    () => [
      {
        headerName: "Employee",
        field: "firstName",
        cellRenderer: NameCellRenderer,
        filter: true,
        minWidth: 250,
        valueGetter: (params) =>
          `${params.data.firstName} ${params.data.lastName} ${params.data.email}`,
      },
      {
        headerName: "Department",
        field: "department",
        filter: true,
        minWidth: 130,
      },
      {
        headerName: "Position",
        field: "position",
        filter: true,
        minWidth: 200,
      },
      {
        headerName: "Salary",
        field: "salary",
        filter: "agNumberColumnFilter",
        valueFormatter: currencyFormatter,
        minWidth: 120,
        cellStyle: { fontWeight: 500 },
      },
      {
        headerName: "Location",
        field: "location",
        filter: true,
        minWidth: 120,
      },
      {
        headerName: "Rating",
        field: "performanceRating",
        filter: "agNumberColumnFilter",
        cellRenderer: RatingRenderer,
        minWidth: 150,
      },
      {
        headerName: "Projects",
        field: "projectsCompleted",
        filter: "agNumberColumnFilter",
        minWidth: 100,
      },
      {
        headerName: "Skills",
        field: "skills",
        cellRenderer: SkillsRenderer,
        minWidth: 250,
        sortable: false,
        filter: true,
        filterValueGetter: (params) =>
          params.data.skills ? params.data.skills.join(" ") : "",
      },
      {
        headerName: "Hire Date",
        field: "hireDate",
        filter: true,
        valueFormatter: dateFormatter,
        minWidth: 130,
      },
      {
        headerName: "Manager",
        field: "manager",
        filter: true,
        minWidth: 150,
        valueFormatter: (params) => params.value || "—",
      },
      {
        headerName: "Status",
        field: "isActive",
        cellRenderer: StatusCellRenderer,
        filter: true,
        minWidth: 110,
      },
    ],
    []
  );

  const defaultColDef = useMemo(
    () => ({
      sortable: true,
      resizable: true,
      floatingFilter: true,
    }),
    []
  );

  const onBtnExport = useCallback(() => {
    gridRef.current.api.exportDataAsCsv({ fileName: "employees.csv" });
  }, []);

  const onFilterChange = useCallback((e) => {
    setQuickFilter(e.target.value);
  }, []);

  return (
    <div className="grid-section">
      <div className="grid-toolbar">
        <div className="grid-toolbar-left">
          <h2 className="grid-title">Employee Directory</h2>
          <span className="grid-subtitle">{data.length} employees</span>
        </div>
        <div className="grid-toolbar-right">
          <input
            type="text"
            placeholder="Quick search..."
            className="grid-search"
            value={quickFilter}
            onChange={onFilterChange}
          />
          <button className="grid-export-btn" onClick={onBtnExport}>
            Export CSV
          </button>
        </div>
      </div>
      <div style={{ width: "100%", height: 580 }}>
        <AgGridReact
          ref={gridRef}
          rowData={data}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          modules={[AllCommunityModule]}
          theme={customTheme}
          quickFilterText={quickFilter}
          pagination={true}
          paginationPageSize={10}
          paginationPageSizeSelector={[10, 20]}
          animateRows={true}
          enableCellTextSelection={true}
          getRowId={(params) => String(params.data.id)}
        />
      </div>
    </div>
  );
}

export default EmployeeGrid;
