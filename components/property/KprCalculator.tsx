"use client";

import { useEffect, useState } from "react";

export default function KprCalculator() {
  const [showKpr, setShowKpr] = useState(false);

  useEffect(() => {
    // Baca env flag di client-side (aman untuk toggle)
    setShowKpr(process.env.NEXT_PUBLIC_SHOW_KPR === "true");
  }, []);

  if (!showKpr) return null;

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
      <h3 className="font-semibold text-text-dark mb-4">📊 Simulasi KPR Sederhana</h3>
      <div className="space-y-3">
        <label className="block text-sm text-gray-600">Harga Properti</label>
        <input type="number" placeholder="Contoh: 850000000" className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-accent outline-none" />
        
        <label className="block text-sm text-gray-600">Uang Muka (DP)</label>
        <input type="number" placeholder="Contoh: 100000000" className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-accent outline-none" />
        
        <label className="block text-sm text-gray-600">Tenor (Tahun)</label>
        <select className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-accent outline-none">
          <option>15 Tahun</option>
          <option>20 Tahun</option>
          <option>25 Tahun</option>
        </select>

        <div className="bg-bg-warm/20 p-3 rounded-lg mt-4">
          <p className="text-sm text-gray-600">Estimasi Cicilan/Bulan</p>
          <p className="text-xl font-bold text-primary">Rp 0</p>
          <p className="text-xs text-gray-500 mt-1">*Kalkulasi aktif setelah fitur di-approve</p>
        </div>
      </div>
    </div>
  );
}