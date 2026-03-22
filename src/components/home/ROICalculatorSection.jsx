import React, { useState, useEffect, useMemo } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { z } from "zod";

// Schema definition (replace with your actual schema)
const roiCalculatorSchema = z.object({
  numberOfBeds: z.string().optional(),
  numberOfPatients: z.string().optional(),
  avgLoopsClosed: z.string().min(1, "Required field"),
  selectedCptCodes: z.array(z.string()).min(1, "Select at least one CPT code"),
});

const ROICalculatorSection = () => {
  const [calculationMode, setCalculationMode] = useState("simple");
  const [roiResults, setRoiResults] = useState({
    monthlyLoopIQCost: 0,
    totalMonthlyRevenue: 0,
    netROI: 0,
    paybackPeriod: "N/A",
  });

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(roiCalculatorSchema),
    defaultValues: {
      numberOfBeds: "",
      numberOfPatients: "",
      avgLoopsClosed: "",
      selectedCptCodes: [],
    },
  });

  const watchedValues = watch();

  // CPT Codes data
  const cptCodes = useMemo(
    () => ({
      transitionalCare: [
        {
          code: "99495",
          value: "$180",
          description:
            "Transitional Care Management (TCM) - moderate complexity",
        },
        {
          code: "99496",
          value: "$250",
          description: "Transitional Care Management (TCM) - high complexity",
        },
      ],
      chronicCare: [
        {
          code: "99490",
          value: "$60",
          description: "Chronic Care Management (CCM) - 20 minutes",
        },
        {
          code: "99491",
          value: "$85",
          description: "Chronic Care Management (CCM) - additional 20 minutes",
        },
        {
          code: "99439",
          value: "$47",
          description:
            "Chronic Care Management (CCM) - each additional 20 minutes",
        },
      ],
      remoteMonitoring: [
        {
          code: "99457",
          value: "$50",
          description:
            "Remote Patient Monitoring (RPM) - setup and patient education",
        },
        {
          code: "99458",
          value: "$40",
          description:
            "Remote Patient Monitoring (RPM) - device supply and initial setup",
        },
      ],
      officeVisits: [
        {
          code: "99213",
          value: "$75",
          description: "Office/outpatient visit - low complexity",
        },
        {
          code: "99214",
          value: "$125",
          description: "Office/outpatient visit - moderate complexity",
        },
        {
          code: "99215",
          value: "$150",
          description: "Office/outpatient visit - high complexity",
        },
      ],
    }),
    []
  );

  // Calculate ROI
  const calculateROI = React.useCallback(
    (data) => {
      const avgLoops = Number(data.avgLoopsClosed);
      const selectedCodes = data.selectedCptCodes || [];

      // Calculate total monthly revenue from selected CPT codes
      let totalMonthlyRevenue = 0;
      Object.values(cptCodes)
        .flat()
        .forEach((cpt) => {
          if (selectedCodes.includes(cpt.code)) {
            const cptValue = parseInt(cpt.value.replace("$", ""));
            totalMonthlyRevenue += cptValue * avgLoops;
          }
        });

      // LoopIQ cost calculation (example: $2,500/month base cost)
      const monthlyLoopIQCost = 2500;

      // Net ROI
      const netROI = totalMonthlyRevenue - monthlyLoopIQCost;

      // Payback period (if positive ROI)
      const paybackPeriod = netROI > 0 ? "< 1 Month" : "N/A";

      return {
        monthlyLoopIQCost,
        totalMonthlyRevenue,
        netROI,
        paybackPeriod,
      };
    },
    [cptCodes]
  );

  // Auto-calculate when form values change
  useEffect(() => {
    if (
      watchedValues.avgLoopsClosed &&
      watchedValues.selectedCptCodes?.length > 0
    ) {
      const results = calculateROI(watchedValues);
      setRoiResults(results);
    }
  }, [watchedValues, calculateROI]);

  const onSubmit = (data) => {
    const results = calculateROI(data);
    setRoiResults(results);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const [simpleInputs, setSimpleInputs] = useState({
    numberOfBeds: "",
    numberOfPatients: "",
    avgLoopsClosedPercentage: 10,
  });

  // Simple Mode ROI calculation
  useEffect(() => {
    const { numberOfBeds, numberOfPatients, avgLoopsClosedPercentage } =
      simpleInputs;

    const beds = Number(numberOfBeds) || 0;
    const patients = Number(numberOfPatients) || 0;
    const loopsPercent = Number(avgLoopsClosedPercentage) / 100;

    // Example assumptions (you can tweak)
    const baseCost = 2500;
    const perBedRevenue = 500; // $500 per bed per month
    const perPatientRevenue = 100; // $100 per patient per month

    // Calculate total revenue
    const revenueFromBeds = beds * perBedRevenue * loopsPercent;
    const revenueFromPatients = patients * perPatientRevenue * loopsPercent;
    const totalMonthlyRevenue = revenueFromBeds + revenueFromPatients;

    const netROI = totalMonthlyRevenue - baseCost;

    setRoiResults({
      monthlyLoopIQCost: baseCost,
      totalMonthlyRevenue,
      netROI,
      paybackPeriod: netROI > 0 ? "< 1 Month" : "N/A",
    });
  }, [simpleInputs]);

  return (
    <motion.div
      className="bg-primary py-18 relative"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <motion.h2
              className="text-4xl md:text-6xl font-semibold mb-6 text-white"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              LoopIQ ROI Calculator
            </motion.h2>
            <motion.p
              className="text-lg mb-2 text-neutral-400/90"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
            >
              Enter Your Patients or beds → We will show you how many leads are
              slipping through today
            </motion.p>
            <motion.p
              className="text-lg mb-6 text-neutral-400/90"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
            >
              What is costing you, and how LoopIQ pays you back.
            </motion.p>
            <motion.p
              className="italic text-neutral-400 font-bold"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              viewport={{ once: true }}
            >
              Preventing 5 readmissions/month = $50 - 100k saved. LoopIQ targets
              a 10 - 20% reduction in 90 days
            </motion.p>
          </motion.div>

          {/* Calculator Form */}
          <motion.div
            className="rounded-3xl p-8 shadow-lg bg-[#F5FCFF]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Tabs
              value={calculationMode}
              onValueChange={setCalculationMode}
              className="w-full"
            >
              {/* Mode Toggle */}
              <motion.div
                className="flex justify-center mb-8"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <TabsList className="grid w-fit grid-cols-2 bg-white shadow-md rounded-full p-1 h-auto">
                  <TabsTrigger
                    value="simple"
                    className="rounded-full cursor-pointer px-4 py-2 font-medium text-brand-secondary data-[state=active]:bg-gradient-to-r data-[state=active]:from-brand-hyperlink data-[state=active]:to-brand-accent-blue data-[state=active]:text-white"
                  >
                    Simple Mode
                  </TabsTrigger>

                  <TabsTrigger
                    value="advanced"
                    className="rounded-full cursor-pointer px-4 py-2 font-medium text-brand-secondary data-[state=active]:bg-gradient-to-r data-[state=active]:from-brand-hyperlink data-[state=active]:to-brand-accent-blue data-[state=active]:text-white"
                  >
                    Advance Mode
                  </TabsTrigger>
                </TabsList>
              </motion.div>

              <TabsContent value="simple" className="mt-0">
                <SimpleModeCalculator
                  {...simpleInputs}
                  setInputs={setSimpleInputs}
                  results={roiResults}
                />
              </TabsContent>

              <TabsContent value="advanced" className="mt-0">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                  <ModeContent
                    register={register}
                    errors={errors}
                    control={control}
                    cptCodes={cptCodes}
                    roiResults={roiResults}
                    formatCurrency={formatCurrency}
                  />
                </form>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default ROICalculatorSection;

const ModeContent = ({
  register,
  errors,
  control,
  cptCodes,
  roiResults,
  formatCurrency,
}) => {
  return (
    <>
      {/* Input Fields */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="space-y-2">
          <Label className="font-medium font-gray-500">
            Number of Beds (Optional)
          </Label>
          <Input
            placeholder="e.g: 50"
            {...register("numberOfBeds")}
            className="h-12 border focus:ring-2"
            type="number"
            style={{
              backgroundColor: "var(--color-brand-white)",
              borderColor: "var(--color-brand-light-gray)",
              "--tw-ring-color": "var(--color-brand-hyperlink)",
            }}
          />
          {errors.numberOfBeds && (
            <p className="text-sm text-red-600">
              {errors.numberOfBeds.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label className="font-medium">Number of Patients (Optional)</Label>
          <Input
            placeholder="e.g: 300"
            {...register("numberOfPatients")}
            type="number"
            className="h-12 border focus:ring-2"
            style={{
              backgroundColor: "var(--color-brand-white)",
              borderColor: "var(--color-brand-light-gray)",
              "--tw-ring-color": "var(--color-brand-hyperlink)",
            }}
          />
          {errors.numberOfPatients && (
            <p className="text-sm text-red-600">
              {errors.numberOfPatients.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label className="font-medium">Avg. Loops Closed per Month</Label>
          <Input
            placeholder="e.g: 100"
            {...register("avgLoopsClosed")}
            type="number"
            className="h-12 border focus:ring-2"
            style={{
              backgroundColor: "var(--color-brand-white)",
              borderColor: "var(--color-brand-light-gray)",
              "--tw-ring-color": "var(--color-brand-hyperlink)",
            }}
          />
          {errors.avgLoopsClosed && (
            <p className="text-sm text-red-600">
              {errors.avgLoopsClosed.message}
            </p>
          )}
        </div>
      </motion.div>

      {/* CPT Codes Selection */}
      <motion.div
        className="space-y-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        viewport={{ once: true }}
      >
        <div>
          <Label className="font-bold text-lg block">Select CPT Codes</Label>
          <p
            className="text-sm mb-6"
            style={{ color: "var(--color-brand-secondary)" }}
          >
            Choose the CPT code relevant to your practices to calculate
            potential revenue on real reimbursement values
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Transitional Care */}
          <div className="space-y-4">
            <h4 className="font-semibold text-[#343844]">Transitional Care</h4>
            <div className="bg-white p-5 rounded-lg border border-primary space-y-4">
              {cptCodes.transitionalCare.map((cpt) => (
                <Controller
                  name="selectedCptCodes"
                  control={control}
                  render={({ field }) => (
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={cpt.code}
                        checked={field.value?.includes(cpt.code) || false}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            field.onChange([...(field.value || []), cpt.code]);
                          } else {
                            field.onChange(
                              (field.value || []).filter(
                                (code) => code !== cpt.code
                              )
                            );
                          }
                        }}
                        className="data-[state=checked]:border-hyperlink"
                        style={{
                          "--checkbox-checked-bg":
                            "var(--color-brand-hyperlink)",
                        }}
                      />
                      <label
                        htmlFor={cpt.code}
                        className="text-sm font-medium cursor-pointer"
                        style={{
                          color: "var(--color-brand-hyperlink)",
                        }}
                      >
                        <span style={{ color: "rgba(56, 82, 156, 1)" }}>
                          {cpt.code}
                        </span>{" "}
                        <span style={{ color: "rgba(56, 82, 156, 1)" }}>
                          ({cpt.value})
                        </span>
                      </label>
                    </div>
                  )}
                />
              ))}
            </div>
          </div>

          {/* Chronic Care */}
          <div className="space-y-4">
            <h4 className="font-semibold text-[#343844]">Chronic Care</h4>
            <div className="bg-white p-5 rounded-lg border border-primary space-y-4">
              {cptCodes.chronicCare.map((cpt) => (
                <Controller
                  name="selectedCptCodes"
                  control={control}
                  render={({ field }) => (
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={cpt.code}
                        checked={field.value?.includes(cpt.code) || false}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            field.onChange([...(field.value || []), cpt.code]);
                          } else {
                            field.onChange(
                              (field.value || []).filter(
                                (code) => code !== cpt.code
                              )
                            );
                          }
                        }}
                        className="data-[state=checked]:border-hyperlink"
                        style={{
                          "--checkbox-checked-bg":
                            "var(--color-brand-hyperlink)",
                        }}
                      />
                      <label
                        htmlFor={cpt.code}
                        className="text-sm font-medium cursor-pointer"
                        style={{
                          color: "var(--color-brand-hyperlink)",
                        }}
                      >
                        <span style={{ color: "rgba(56, 82, 156, 1)" }}>
                          {cpt.code}
                        </span>{" "}
                        <span style={{ color: "rgba(56, 82, 156, 1)" }}>
                          ({cpt.value})
                        </span>
                      </label>
                    </div>
                  )}
                />
              ))}
            </div>
          </div>

          {/* Remote Monitoring */}
          <div className="space-y-4">
            <h4 className="font-semibold text-[#343844]">Remote Monitoring</h4>
            <div className="bg-white p-5 rounded-lg border border-primary space-y-4">
              {cptCodes.remoteMonitoring.map((cpt) => (
                <Controller
                  name="selectedCptCodes"
                  control={control}
                  render={({ field }) => (
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={cpt.code}
                        checked={field.value?.includes(cpt.code) || false}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            field.onChange([...(field.value || []), cpt.code]);
                          } else {
                            field.onChange(
                              (field.value || []).filter(
                                (code) => code !== cpt.code
                              )
                            );
                          }
                        }}
                        className="data-[state=checked]:border-hyperlink"
                        style={{
                          "--checkbox-checked-bg":
                            "var(--color-brand-hyperlink)",
                        }}
                      />
                      <label
                        htmlFor={cpt.code}
                        className="text-sm font-medium cursor-pointer"
                        style={{
                          color: "var(--color-brand-hyperlink)",
                        }}
                      >
                        <span style={{ color: "rgba(56, 82, 156, 1)" }}>
                          {cpt.code}
                        </span>{" "}
                        <span style={{ color: "rgba(56, 82, 156, 1)" }}>
                          ({cpt.value})
                        </span>
                      </label>
                    </div>
                  )}
                />
              ))}
            </div>
          </div>

          {/* Office / Escalated Visits */}
          <div className="space-y-4">
            <h4 className="font-semibold text-[#343844]">
              Office / Escalated Visits
            </h4>
            <div className="bg-white p-5 rounded-lg border border-primary space-y-4">
              {cptCodes.officeVisits.map((cpt) => (
                <Controller
                  name="selectedCptCodes"
                  control={control}
                  render={({ field }) => (
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={cpt.code}
                        checked={field.value?.includes(cpt.code) || false}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            field.onChange([...(field.value || []), cpt.code]);
                          } else {
                            field.onChange(
                              (field.value || []).filter(
                                (code) => code !== cpt.code
                              )
                            );
                          }
                        }}
                        className="data-[state=checked]:border-hyperlink"
                        style={{
                          "--checkbox-checked-bg":
                            "var(--color-brand-hyperlink)",
                        }}
                      />
                      <label
                        htmlFor={cpt.code}
                        className="text-sm font-medium cursor-pointer"
                        style={{
                          color: "var(--color-brand-hyperlink)",
                        }}
                      >
                        <span style={{ color: "rgba(56, 82, 156, 1)" }}>
                          {cpt.code}
                        </span>{" "}
                        <span style={{ color: "rgba(56, 82, 156, 1)" }}>
                          ({cpt.value})
                        </span>
                      </label>
                    </div>
                  )}
                />
              ))}
            </div>
          </div>
        </div>

        {errors.selectedCptCodes && (
          <p className="text-sm text-red-600">
            {errors.selectedCptCodes.message}
          </p>
        )}
      </motion.div>

      {/* ROI Results */}
      {roiResults && (
        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
        >
          <h3
            className="text-xl font-bold mb-6 text-center"
            style={{ color: "var(--color-brand-primary)" }}
          >
            Your Estimated ROI
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div
              className="rounded-xl p-6 text-center border"
              style={{
                backgroundColor: "var(--color-brand-white)",
                borderColor: "var(--color-brand-light-gray)",
              }}
            >
              <div className="font-semibold mb-2">Monthly LoopIQ Cost</div>
              <div
                className="text-2xl font-bold"
                style={{ color: "var(--color-brand-hyperlink)" }}
              >
                {formatCurrency(roiResults.monthlyLoopIQCost)}
              </div>
            </div>
            <div
              className="rounded-xl p-6 text-center border"
              style={{
                backgroundColor: "var(--color-brand-white)",
                borderColor: "var(--color-brand-light-gray)",
              }}
            >
              <div className="font-semibold mb-2">Monthly CPT Revenue</div>
              <div
                className="text-2xl font-bold"
                style={{ color: "var(--color-brand-hyperlink)" }}
              >
                {formatCurrency(roiResults.totalMonthlyRevenue)}
              </div>
            </div>
            <div
              className="rounded-xl p-6 text-center border"
              style={{
                backgroundColor: "var(--color-brand-white)",
                borderColor: "var(--color-brand-light-gray)",
              }}
            >
              <div className="font-semibold mb-2">Net ROI</div>
              <div
                className="text-2xl font-bold"
                style={{ color: "var(--color-brand-hyperlink)" }}
              >
                {formatCurrency(roiResults.netROI)}
              </div>
            </div>
            <div
              className="rounded-xl p-6 text-center border"
              style={{
                backgroundColor: "var(--color-brand-white)",
                borderColor: "var(--color-brand-light-gray)",
              }}
            >
              <div className="font-semibold mb-2">Payback Period</div>
              <div
                className="text-2xl font-bold"
                style={{ color: "var(--color-brand-hyperlink)" }}
              >
                {roiResults.paybackPeriod}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
};

const SimpleModeCalculator = ({
  numberOfBeds,
  numberOfPatients,
  avgLoopsClosedPercentage,
  results,
  setInputs,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, margin: "-100px" }}
      className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-[#F9FCFF] "
    >
      {/* Left Side - Inputs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        viewport={{ once: true }}
        className="space-y-4"
      >
        {/* Beds */}
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-700">
            Number of Beds (Optional)
          </label>
          <input
            type="number"
            value={numberOfBeds || ""}
            placeholder="e.g. 50"
            onChange={(e) =>
              setInputs((prev) => ({ ...prev, numberOfBeds: e.target.value }))
            }
            className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Patients */}
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-700">
            Number of Patients (Optional)
          </label>
          <input
            type="number"
            value={numberOfPatients || ""}
            placeholder="e.g. 300"
            onChange={(e) =>
              setInputs((prev) => ({
                ...prev,
                numberOfPatients: e.target.value,
              }))
            }
            className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Avg Loops Slider */}
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-700">
            Avg. Loops Closed per Month
          </label>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={100}
              value={avgLoopsClosedPercentage}
              onChange={(e) =>
                setInputs((prev) => ({
                  ...prev,
                  avgLoopsClosedPercentage: Number(e.target.value),
                }))
              }
              className="flex-1 accent-blue-500"
            />
            <span className="text-sm font-medium text-blue-600">
              {avgLoopsClosedPercentage} %
            </span>
          </div>
        </div>
      </motion.div>

      {/* Right Side - Results */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        viewport={{ once: true }}
        className="bg-white rounded-xl p-3 md:p-6 border shadow-sm space-y-3"
      >
        <h3 className="text-lg font-semibold mb-4 text-gray-800">
          Projected Monthly ROI
        </h3>

        <div className="border rounded-lg p-3 flex justify-between text-gray-700">
          <span>Base fee</span>
          <span className="font-semibold text-[#0499CB]">
            ${results.monthlyLoopIQCost?.toLocaleString() || 2500}
          </span>
        </div>

        <div className="border rounded-lg p-3 flex justify-between text-gray-700">
          <span>Per bed / Patient fee</span>
          <span className="font-semibold text-[#0499CB]">$0</span>
        </div>

        <div className="border rounded-lg p-3 flex justify-between text-gray-700">
          <span>Projected CPT Revenue</span>
          <span className="font-semibold text-[#0499CB]">
            ${results.totalMonthlyRevenue?.toLocaleString() || 0}
          </span>
        </div>

        <div className="border rounded-lg p-3 flex justify-between text-gray-800 text-base font-semibold">
          <span>Total Monthly revenue</span>
          <span className="text-[#0499CB] text-lg">
            ${results.netROI?.toLocaleString() || 0}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
};
