import React, { useState } from "react";
import {
  TrendingUp,
  DollarSign,
  Users,
  MousePointer,
  Activity,
  Target,
  BadgeIndianRupee
} from "lucide-react";

import { calculateMetrics, getInsight } from "../../utility/calculateMetrics";
import { useFormik } from "formik";

const initialValues = {
  adSpend: "",
  revenue: "",
  clicks: "",
  impressions: "",
  customers: ""
}
export default function MarketingCalculator() {

  const { values, handleSubmit, handleChange, handleReset, errors } = useFormik({
    initialValues: initialValues,
    onSubmit: (data, action) => {
      console.log('Data: ', data);
      action.resetForm();
    }
  })

  // ✅ Use utility for matrics calculation
  const { roas, profit, cac, ctr, cpc, convRate, spend, rev } = calculateMetrics(values);

  const { text: insightText, color: insightColor } = getInsight(
    Number(roas),
    spend,
    rev
  );

  return (
    <section id="calculator" className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4">
            <div className="p-3 flex items-center justify-center bg-indigo-50 dark:bg-indigo-950 rounded-2xl border border-indigo-100 dark:border-indigo-800">
              <BadgeIndianRupee strokeWidth={1.5} size={45} className="text-indigo-600 dark:text-indigo-300" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              The Calculator
            </h2>
          </div>
          <p className="mt-4 text-lg text-slate-600">
            Enter your metrics below. The math happens instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto">

          {/* LEFT SIDE */}
          <div className="lg:col-span-5 bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900 mb-6">
              Enter Your Data
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <InputField
                  label="Ad Spend (₹)"
                  name="adSpend"
                  value={values.adSpend}
                  onChange={handleChange}
                  placeholder="e.g. 10000"
                />
              </div>

              <div>
                <InputField
                  label="Total Revenue (₹)"
                  name="revenue"
                  value={values.revenue}
                  onChange={handleChange}
                  placeholder="e.g. 45000"
                />
              </div>

              <div className="pt-4 border-t border-slate-200">
                <InputField
                  label="Total Impressions"
                  name="impressions"
                  value={values.impressions}
                  onChange={handleChange}
                  placeholder="e.g. 50000"
                />
              </div>

              <div>
                <InputField
                  label="Total Clicks"
                  name="clicks"
                  value={values.clicks}
                  onChange={handleChange}
                  placeholder="e.g. 1500"
                />
              </div>

              <div>
                <InputField
                  label="New Customers"
                  name="customers"
                  value={values.customers}
                  onChange={handleChange}
                  placeholder="e.g. 45"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <button
                  onClick={handleReset}
                  className="mt-8 w-full py-3 px-4 bg-slate-200 hover:bg-slate-300 text-slate-700 font-medium rounded-lg transition-colors"
                >
                  Reset Values
                </button>
                <button

                  className="mt-8 w-full py-3 px-4 bg-green-200 hover:bg-green-300 text-slate-700 font-medium rounded-lg transition-colors"
                >
                  Generate Insights
                </button>
              </div>
            </form>
          </div>

          {/* RIGHT SIDE */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/50 flex flex-col justify-center">
            <h3 className="text-lg font-semibold text-slate-900 mb-6">
              Your Results
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              {/* ROAS */}
              <div className="bg-indigo-50/50 border border-indigo-100 p-4 rounded-xl flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-indigo-600 mb-1">
                    ROAS
                  </p>
                  <p className="text-2xl font-bold text-slate-900">
                    {roas}x
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-indigo-200" />
              </div>

              {/* Profit */}
              <div className="bg-emerald-50/50 border border-emerald-100 p-4 rounded-xl flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-emerald-600 mb-1">
                    Net Profit
                  </p>
                  <p className="text-2xl font-bold text-slate-900">
                    ₹{profit.toLocaleString()}
                  </p>
                </div>
                <DollarSign className="w-8 h-8 text-emerald-200" />
              </div>

              {/* CAC */}
              <OverviewCards
                label="CAC"
                value={`₹${cac}`}
                icon={<Users className="w-6 h-6 text-slate-300" />}
              />

              {/* CTR */}
              <OverviewCards
                label="CTR"
                value={`${ctr}%`}
                icon={<MousePointer className="w-6 h-6 text-slate-300" />}
              />

              {/* CPC */}
              <OverviewCards
                label="Avg. CPC"
                value={`₹${cpc}`}
                icon={<Activity className="w-6 h-6 text-slate-300" />}
              />

              {/* Conversion Rate */}
              <OverviewCards
                label="Conv. Rate"
                value={`${convRate}%`}
                icon={<Target className="w-6 h-6 text-slate-300" />}
              />
            </div>

            {/* Insight */}
            <div
              className={`mt-8 p-4 rounded-xl border ${insightColor} transition-colors duration-300`}
            >
              <p className="text-sm font-semibold mb-1">AI Insight</p>
              <p className="text-sm">{insightText}</p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

interface InputFieldProps {
  label: string;
  name: string;
  type?: string;
  value: string;
  placeholder?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function InputField({ label, name, type = "text", value, placeholder, onChange }: InputFieldProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none 
          focus:ring-2 focus:ring-blue-100 focus:border-blue-500 shadow-sm focus:shadow-md
          transition-all"
      />
    </div>
  );
}

// overview cards
interface Cards {
  label: string;
  value: string;
  icon?: React.ReactNode;
}
export function OverviewCards({ label, value, icon }: Cards) {
  return (
    <>
      <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl flex items-center justify-between
        hover:bg-slate-100 duration-300 transform-all"
      >
        <div>
          <p className="text-sm font-medium text-slate-500 mb-1">
            {label}
          </p>
          <p className="text-xl font-bold text-slate-900">
            {value}
          </p>
        </div>
        {icon}
      </div>
    </>
  )
}