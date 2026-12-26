import type { CpuType } from "../../types/types";

interface CoresThreadsRowProps {
  rowName: string;
  rowData: string;
  cpuHeaderClass: string;
  editMode: boolean;
  type: string;
  coresValue: string | number;
  threadsValue: string | number;
  cpuData: CpuType;
  setCpuData: (data: CpuType) => void;
}

// Render each data row inside the CPU table
export default function CoresThreadsRow({
  rowName,
  rowData,
  cpuHeaderClass,
  editMode,
  type,
  coresValue,
  threadsValue,
  cpuData,
  setCpuData,
}: CoresThreadsRowProps) {
  function handleChange(value: string, dataName: string) {
    if (type === "text") {
      setCpuData({ ...cpuData, [dataName]: value.trim() });
    } else {
      setCpuData({ ...cpuData, [dataName]: Number(value.trim()) });
    }
  }

  return (
    <>
      {editMode ? (
        <tr className="edit-mode-row">
          <th>
            <label htmlFor="cores-input">{rowName}</label>
          </th>
          <td>
            <div className="edit-mode-dual-inputs">
              <input
                id="cores-input"
                className="edit-input-field"
                type={type}
                defaultValue={coresValue || ""}
                onChange={(e) => handleChange(e.target.value, "cores")}
              />
              <span>/</span>
              <input
                id="threads-input"
                className="edit-input-field"
                type={type}
                defaultValue={threadsValue || ""}
                onChange={(e) => handleChange(e.target.value, "threads")}
              />
            </div>
          </td>
        </tr>
      ) : (
        <tr>
          <th>{rowName}</th>
          <td className={cpuHeaderClass}>{rowData}</td>
        </tr>
      )}
    </>
  );
}
