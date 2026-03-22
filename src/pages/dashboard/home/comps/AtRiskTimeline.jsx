import CountdownTimer from "@/components/common/CountdownTimer";
import { LeadAction } from "@/components/common/LeadAction";
import Spinner from "@/components/common/Spinner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useGetPatientsQuery } from "@/redux/apis/patientsApi";
import { Mail, Search, User } from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDebounce } from "use-debounce";

const AtRiskTimeline = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm] = useDebounce(searchTerm, 500);

  const {
    data: patientsData,
    isLoading,
    refetch,
  } = useGetPatientsQuery({
    size: 10,
    page: 1,
    ...(debouncedSearchTerm && { search: debouncedSearchTerm }),
  });

  const timelineData = useMemo(
    () =>
      patientsData?.data?.map((patient, index) => ({
        id: patient.id,
        name: patient.patient_name,
        specialty: patient.department,
        loopStage: patient.loop_stage,
        contactNumber: patient.contact_number,
        email: patient.email,

        slaTimeLeft: patient.time_left || "00:00:00",
        cptRevenue: `$${patient.revenue_earned || 0}`,
        risks: patient.risk_percentage || 0,
        lastContactedBy: patient.last_contacted_by || "Unknown",
        lastContactedAt: patient.last_contacted_at
          ? new Date(patient.last_contacted_at).toLocaleDateString()
          : null,
        avatar: `/images/avatar-${(index % 3) + 1}.jpg`, // Cycle through available avatars
      })) || [],
    [patientsData?.data]
  );

  const getRiskStyling = (riskLevel) => {
    if (riskLevel >= 76) {
      return {
        bgClass: "bg-red-100",
        textClass: "text-red-700",
        borderClass: "border-red-200",
      };
    } else if (riskLevel >= 51) {
      return {
        bgClass: "bg-orange-100",
        textClass: "text-orange-700",
        borderClass: "border-orange-200",
      };
    } else if (riskLevel >= 26) {
      return {
        bgClass: "bg-yellow-100",
        textClass: "text-yellow-700",
        borderClass: "border-yellow-200",
      };
    } else {
      return {
        bgClass: "bg-green-100",
        textClass: "text-green-700",
        borderClass: "border-green-200",
      };
    }
  };

  return (
    <Card className="border-none shadow-none">
      <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-3 sm:px-6 py-4 gap-3 sm:gap-0">
        <CardTitle className="text-lg font-semibold text-gray-900">
          At Risk Timeline
        </CardTitle>
        <div className="relative w-full sm:w-auto sm:max-w-60">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Search patient here..."
            className="pl-9 w-full" // add left padding to avoid overlap
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </CardHeader>
      <CardContent className="px-3 sm:px-6 space-y-3">
        {/* Column Headers - Hidden on mobile */}
        <div className="hidden md:grid grid-cols-[1.4fr_1.1fr_1fr_1fr_0.8fr_1.2fr_0.5fr] gap-3 px-4 py-2 text-xs font-medium text-gray-500 border-b border-gray-100">
          <div>Specialty</div>
          <div className="w-16">Loop Stage</div>
          <div>SLA Time Left</div>
          <div>CPT Revenue</div>
          <div>Risks</div>
          <div>Last Contacted By</div>
          <div></div>
        </div>
        <div className="space-y-3">
          {isLoading ? (
            <div className="flex justify-center items-center py-8">
              <Spinner />
            </div>
          ) : timelineData.length === 0 ? (
            <div className="bg-white rounded-lg border border-gray-200 py-16 text-center">
              <Mail className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 font-medium">Not Found</p>
              <p className="text-gray-400 text-sm mt-1">
                Try adjusting your filters or search criteria
              </p>
            </div>
          ) : (
            timelineData.map((row) => (
              <div
                key={row.id}
                className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 p-3 sm:p-4"
              >
                {/* Mobile Layout */}
                <div className="md:hidden space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div>
                        <div
                          className="text-sm font-medium text-brand-text-dark cursor-pointer transition-all duration-200"
                          onClick={() => {
                            navigate(`/dashboard/leads/info/${row.id}`);
                          }}
                        >
                          {row.name}
                          {/* {row.name.length > 12
                            ? row.name.slice(0, 12) + "..."
                            : row.name} */}
                        </div>
                        <div className="text-xs text-gray-500">
                          {row.specialty}
                        </div>
                      </div>
                    </div>
                    <LeadAction patient={row} refetch={refetch} />
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="">
                      <span className="text-gray-500">Loop Stage:</span>
                      <div className="text-gray-900 font-medium">
                        {row.loopStage}
                      </div>
                    </div>
                    <div>
                      <span className="text-gray-500">SLA Time:</span>
                      <div className="mt-1">
                        <CountdownTimer timeString={row.slaTimeLeft} />
                      </div>
                    </div>
                    <div>
                      <span className="text-gray-500">Revenue:</span>
                      <div className="text-gray-900 font-medium">
                        {row.cptRevenue}
                      </div>
                    </div>
                    <div>
                      <span className="text-gray-500">Risk:</span>
                      <div className="flex items-center mt-1">
                        {(() => {
                          const riskStyling = getRiskStyling(row.risks);
                          return (
                            <span
                              className={`${riskStyling.bgClass} ${riskStyling.textClass} px-2 py-0.5 rounded text-xs font-medium border ${riskStyling.borderClass}`}
                            >
                              {row.risks}%
                            </span>
                          );
                        })()}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 pt-2 border-t border-gray-100">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: "rgba(4, 153, 203, 1)" }}
                    >
                      <User
                        size={14}
                        className="text-xs font-medium text-white"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs text-gray-900 truncate">
                        {row.lastContactedBy}
                      </div>
                      <div className="text-xs text-gray-500">
                        {row.lastContactedAt ? `Last contacted ${row.lastContactedAt}` : "Last contacted"}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Desktop Layout */}
                <div className="hidden md:grid grid-cols-[1.4fr_1.1fr_1fr_1fr_0.8fr_1.2fr_0.5fr] gap-3 items-center">
                  <div>
                    <div className="flex items-center space-x-3">
                      <div>
                        {/* Name */}
                        <div
                          className="w-full text-sm font-medium text-brand-text-dark cursor-pointer transition-all duration-200"
                          style={{
                            textDecoration: "none",
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.textDecoration = "underline";
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.textDecoration = "none";
                          }}
                          onClick={() => {
                            navigate(`/dashboard/leads/info/${row.id}`);
                          }}
                        >
                          {row.name.length > 10
                            ? row.name.slice(0, 10) + "..."
                            : row.name}
                        </div>
                        <div className="text-xs text-gray-500">
                          {row.specialty}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-900 w-14">
                    {row.loopStage}
                  </div>

                  <div>
                    <CountdownTimer timeString={row.slaTimeLeft} />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-gray-900">
                      {row.cptRevenue}
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      {(() => {
                        const riskStyling = getRiskStyling(row.risks);
                        return (
                          <span
                            className={`${riskStyling.bgClass} ${riskStyling.textClass} px-3 py-0.5 rounded-md text-xs font-medium border ${riskStyling.borderClass}`}
                          >
                            {row.risks}%
                          </span>
                        );
                      })()}
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: "rgba(4, 153, 203, 1)" }}
                      >
                        <User
                          size={16}
                          className="text-xs font-medium text-white"
                        />
                      </div>
                      <div>
                        <div className="text-xs text-gray-900">
                          <div className="text-xs text-gray-900 truncate">
                            {row.lastContactedBy?.length > 8
                              ? `${row.lastContactedBy.slice(0, 8)}...`
                              : row.lastContactedBy}
                          </div>
                        </div>
                        <div className="text-xs text-gray-500">
                          {row.lastContactedAt || "Agent"}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <LeadAction patient={row} refetch={refetch} />
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default AtRiskTimeline;
