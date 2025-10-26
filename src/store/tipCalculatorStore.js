import { create } from "zustand";

export const useTipCalculatorStore = create((set) => ({
  tip: '',
  bill: '',
  numPeople: '',
  setTip: (newTip) => set(() => ({ tip: newTip })),
  setBill: (value) => set(() => ({bill: value})), 
  setNumPeople: (value) => set(() => ({numPeople: value}))
}));
