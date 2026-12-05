import type React from "react";
import type { CpuType, NewCpu } from "./types";

export type UiState = {
  showSearch: boolean;
  showAll: boolean;
  showAddForm: boolean;
  showIndex: boolean;
  totalPages: number;
  totalCount: number;
  loadingMessage: boolean;
  notificationMessage: boolean;
  confirmationMessage: boolean;
  dialogMessage: string;
};

export type UiActions =
  | { type: "TOGGLE_SEARCH" }
  | { type: "TOGGLE_SHOW_ALL" }
  | { type: "TOGGLE_ADD_FORM" }
  | { type: "TOGGLE_INDEX" }
  | { type: "SET_TOTAL_PAGES"; payload: number }
  | { type: "SET_TOTAL_COUNT"; payload: number }
  | { type: "TOGGLE_LOADING_MESSAGE"; payload: boolean }
  | { type: "TOGGLE_NOTIFICATION_MESSAGE"; payload: boolean }
  | { type: "TOGGLE_CONFIRMATION_MESSAGE"; payload: boolean }
  | { type: "SET_DIALOG_MESSAGE"; payload: string };

export type DataState = {
  cpus: CpuType[];
  loading: boolean;
  error: string | null;
  cpuSelected: CpuType | null;
};

export type DataActions =
  | { type: "FETCH_START" }
  | { type: "FETCH_SUCCESS"; payload: CpuType[] }
  | { type: "FETCH_FAILURE"; payload: string }
  | { type: "ADD_CPU"; payload: CpuType }
  | { type: "SELECT_CPU"; payload: CpuType | null };

export type CpuContextType = {
  addCpu: (cpu: NewCpu) => Promise<boolean>;
  updateCpu: (cpu: CpuType) => Promise<boolean>;
  deleteCpu: () => Promise<void>;
  dataState: DataState;
  dataDispatch: React.Dispatch<DataActions>;
  uiState: UiState;
  uiDispatch: React.Dispatch<UiActions>;
};
