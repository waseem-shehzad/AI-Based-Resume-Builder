import { useState, useCallback, useRef, useEffect, useMemo } from "react";
import type { CVData, TemplateTheme } from "./types/types";
import { CVForms } from "./components/cv-form";
import { CVPreviews } from "./components/cv-preview";
import {
  ArrowDownToLine,
  Loader2,
  Save,
  RefreshCw,
  Eye,
  EyeOff,
  RibbonIcon,
} from "lucide-react";
import { message, FloatButton, Tooltip, Select } from "antd";
import { Drawer, Checkbox, Divider } from "antd";
import html2canvas from "html2canvas-pro";
import { DashboardLayout } from "./components/layout/dashboard-layout/dashboard-layout";
import GenerateCvModal from "./components/popup/GenerateCvModal";
import jsPDF from "jspdf";
import { CVPDFExport } from "./downloadableFormatCV";

export type CVSection =
  | "Personal Info"
  | "Education"
  | "Work Experience"
  | "Projects"
  | "Skills";

const AUTO_SAVE_KEY = "cv_autoSaveEnabled";
const REAL_TIME_PREVIEW_KEY = "cv_realTimePreviewEnabled";
const PROFILE_KEY = "cv_profile";
const PROFILE_AUTO_KEY = "cv_autoProfileEnabled";
const PROFILE_CV_KEY = "cv_profile_cv";
const INCLUDE_KEYS = {
  work: "cv_include_work",
  edu: "cv_include_edu",
  proj: "cv_include_proj",
  skill: "cv_include_skill",
};

// --- NEW ---
// Custom hook to detect mobile screen sizes.
const useIsMobile = (breakpoint = 768) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < breakpoint);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < breakpoint);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [breakpoint]);

  return isMobile;
};

const formatLastSaved = (date: Date | null) => {
  if (!date) return "Never";
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  if (diff < 60000) return "Just now";
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  return date.toLocaleDateString();
};

export const CV = () => {
  const isMobile = useIsMobile();
  const [activeSection, setActiveSection] =
    useState<CVSection>("Personal Info");
  const [cvData, setCVData] = useState<CVData>();
  const [isSaving, setIsSaving] = useState(false);
  const [isAutoSaving, setIsAutoSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [unsavedChanges, setUnsavedChanges] = useState(false);
  const [visible, setVisible] = useState(false);
  const [selectedTemplate, setSelectedTemplate] =
    useState<TemplateTheme>("modern");
  const [autoProfileEnabled, setAutoProfileEnabled] = useState(() => {
    return localStorage.getItem(PROFILE_AUTO_KEY) !== "false";
  });
  const [libraryOpen, setLibraryOpen] = useState(false);

  const [autoSaveEnabled, setAutoSaveEnabled] = useState(() => {
    return localStorage.getItem(AUTO_SAVE_KEY) !== "false";
  });
  const [realTimePreviewEnabled, setRealTimePreviewEnabled] = useState(() => {
    return localStorage.getItem(REAL_TIME_PREVIEW_KEY) !== "false";
  });

  const previewRef = useRef<HTMLDivElement>(null);
  const autoSaveTimer = useRef<NodeJS.Timeout>();
  const loadDataFromLocal = useCallback(() => {
    const savedData = localStorage.getItem("cv-data");
    const savedTimestamp = localStorage.getItem("cv-last-saved");
    const savedProfile = localStorage.getItem(PROFILE_KEY);
    const savedProfileCV = localStorage.getItem(PROFILE_CV_KEY);
    if (savedData) {
      try {
        setCVData(JSON.parse(savedData));
        if (savedTimestamp) setLastSaved(new Date(savedTimestamp));
      } catch (error) {
        console.error("Failed to parse saved CV data:", error);
        message.error("Failed to load saved data");
      }
    } else if (autoProfileEnabled && savedProfile) {
      try {
        const profile = JSON.parse(savedProfile);
        const baseCv =
          (savedProfileCV && JSON.parse(savedProfileCV)) ||
          ({
            personalInfo: profile,
            education: [],
            workExperience: [],
            projects: [],
            skills: [],
          } as CVData);
        setCVData({ ...baseCv, personalInfo: profile });
      } catch (err) {
        console.error("Failed to load profile for autofill:", err);
      }
    }
  }, [autoProfileEnabled]);

  // 🔹 Run once on mount
  useEffect(() => {
    loadDataFromLocal();
  }, [loadDataFromLocal]);

  useEffect(() => {}, [visible, loadDataFromLocal]);
  useEffect(() => {
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === AUTO_SAVE_KEY) {
        setAutoSaveEnabled(event.newValue !== "false");
      }
      if (event.key === REAL_TIME_PREVIEW_KEY) {
        setRealTimePreviewEnabled(event.newValue !== "false");
      }
    };
    window.addEventListener("storage", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const autoSave = useCallback(
    (data: CVData) => {
      if (!autoSaveEnabled) return;
      if (autoSaveTimer.current) clearTimeout(autoSaveTimer.current);
      autoSaveTimer.current = setTimeout(() => {
        setIsAutoSaving(true);
        try {
          localStorage.setItem("cv-data", JSON.stringify(data));
          const now = new Date();
          localStorage.setItem("cv-last-saved", now.toISOString());
          setLastSaved(now);
          setUnsavedChanges(false);
        } catch (error) {
          console.error("Auto-save failed:", error);
        } finally {
          setIsAutoSaving(false);
        }
      }, 2000);
    },
    [autoSaveEnabled]
  );

  const handleDataChange = useCallback(
    (newData: CVData) => {
      setCVData(newData);
      setUnsavedChanges(true);
      autoSave(newData);
    },
    [autoSave]
  );

  const handleManualSave = useCallback(async () => {
    setIsSaving(true);
    try {
      localStorage.setItem("cv-data", JSON.stringify(cvData || {}));
      const now = new Date();
      localStorage.setItem("cv-last-saved", now.toISOString());
      setLastSaved(now);
      setUnsavedChanges(false);
      message.success("CV saved successfully!");
    } catch (error) {
      console.error("Manual save failed:", error);
      message.error("Failed to save CV");
    } finally {
      setIsSaving(false);
    }
  }, [cvData]);

  const handleSaveProfileCV = useCallback(() => {
    if (!cvData) {
      message.info("No CV data to save as profile.");
      return;
    }
    try {
      localStorage.setItem(PROFILE_CV_KEY, JSON.stringify(cvData));
      if (cvData.personalInfo) {
        localStorage.setItem(PROFILE_KEY, JSON.stringify(cvData.personalInfo));
      }
      message.success("CV saved as default profile.");
    } catch (err) {
      console.error("Failed to save profile CV:", err);
      message.error("Failed to save default profile.");
    }
  }, [cvData]);

  const updateIncludeFlag = useCallback(
    (
      section: "workExperience" | "education" | "projects" | "skills",
      storageKey: string,
      id: string,
      include: boolean
    ) => {
      setCVData((prev) => {
        if (!prev) return prev;
        const arr = prev[section] || [];
        const updatedArr = arr.map((item: any) =>
          item.id === id ? { ...item, include } : item
        );
        const map = JSON.parse(localStorage.getItem(storageKey) || "{}");
        map[id] = include;
        localStorage.setItem(storageKey, JSON.stringify(map));
        return { ...prev, [section]: updatedArr };
      });
    },
    []
  );

  const applyProfileAutofill = useCallback(() => {
    if (!autoProfileEnabled) return;
    const savedProfile = localStorage.getItem(PROFILE_KEY);
    const savedProfileCV = localStorage.getItem(PROFILE_CV_KEY);
    if (!savedProfile) return;
    try {
      const profile = JSON.parse(savedProfile);
      const profileCV = savedProfileCV ? JSON.parse(savedProfileCV) : undefined;
      setCVData((prev) => ({
        personalInfo: profile,
        education: profileCV?.education ?? prev?.education ?? [],
        workExperience: profileCV?.workExperience ?? prev?.workExperience ?? [],
        projects: profileCV?.projects ?? prev?.projects ?? [],
        skills: profileCV?.skills ?? prev?.skills ?? [],
      }));
    } catch (err) {
      console.error("Failed to apply profile autofill:", err);
    }
  }, [autoProfileEnabled]);

  useEffect(() => {
    localStorage.setItem(PROFILE_AUTO_KEY, String(autoProfileEnabled));
    if (autoProfileEnabled) {
      applyProfileAutofill();
    }
  }, [autoProfileEnabled, applyProfileAutofill]);

  const handleExportAsPDF = useCallback(async () => {
    setPreviewMode(true);
    setIsSaving(true);
    setTimeout(async () => {
      try {
        if (!previewRef.current) {
          message.error("Preview not available for PDF export");
          return;
        }
        const element = previewRef.current;

        const canvas = await html2canvas(element, {
          scale: 2,
          useCORS: true,
          backgroundColor: "#ffffff",
        });

        const imgData = canvas.toDataURL("image/png");
        const pdf = new jsPDF("p", "mm", "a4");

        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();

        const imgWidth = pageWidth;
        const imgHeight = (canvas.height * pageWidth) / canvas.width;

        let heightLeft = imgHeight;
        let position = 0;

        // Add first page
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;

        // Add extra pages if content overflows
        while (heightLeft > 0) {
          position = heightLeft - imgHeight;
          pdf.addPage();
          pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
          heightLeft -= pageHeight;
        }

        const fileName = `${cvData?.personalInfo.fullName.replace(
          /\s+/g,
          "_"
        )}_CV.pdf`;
        pdf.save(fileName);

        message.success(`PDF "${fileName}" downloaded successfully!`);
      } catch (error) {
        console.error("Error generating PDF:", error);
        message.error("Failed to export PDF. Please try again.");
      } finally {
        setIsSaving(false);
        setPreviewMode(true);
      }
    }, 2000);
  }, [cvData?.personalInfo.fullName]);

  const togglePreviewMode = useCallback(() => setPreviewMode((p) => !p), []);

  useEffect(() => {
    return () => {
      if (autoSaveTimer.current) clearTimeout(autoSaveTimer.current);
    };
  }, []);

  const rightNavContent = useMemo(
    () => (
      <div className="flex items-center gap-3">
        <Select
          size="small"
          value={selectedTemplate}
          onChange={(val) => setSelectedTemplate(val as TemplateTheme)}
          options={[
            { value: "modern", label: "Modern" },
            { value: "professional", label: "Professional" },
            { value: "creative", label: "Creative" },
            { value: "minimalist", label: "Minimalist" },
          ]}
          style={{ minWidth: 140 }}
        />

        {autoSaveEnabled && (
          <div className="hidden md:flex items-center gap-2 text-sm text-gray-600">
            {isAutoSaving ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <div
                  className={`w-2 h-2 rounded-full ${
                    unsavedChanges ? "bg-yellow-500" : "bg-green-500"
                  }`}
                />
                <span>
                  {unsavedChanges
                    ? "Unsaved changes"
                    : `Saved ${formatLastSaved(lastSaved)}`}
                </span>
              </>
            )}
          </div>
        )}

        {realTimePreviewEnabled && (
          <Tooltip title={previewMode ? "Show editor" : "Preview only"}>
            <button
              onClick={togglePreviewMode}
              className="hidden lg:flex items-center justify-center w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
            >
              {previewMode ? (
                <Eye className="w-4 h-4" />
              ) : (
                <EyeOff className="w-4 h-4" />
              )}
            </button>
          </Tooltip>
        )}

        <Tooltip title="Save manually">
          <button
            onClick={handleManualSave}
            disabled={isSaving || isAutoSaving}
            className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-100 hover:bg-blue-200 text-blue-700 transition-colors disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
          </button>
        </Tooltip>

        <div className="hidden md:flex items-center gap-2">
          <span className="text-xs text-gray-600">Auto profile</span>
          <Select
            size="small"
            value={autoProfileEnabled ? "on" : "off"}
            onChange={(val) => setAutoProfileEnabled(val === "on")}
            options={[
              { value: "on", label: "On" },
              { value: "off", label: "Off" },
            ]}
            style={{ width: 90 }}
          />
          <Tooltip title="Save current CV as default profile">
            <button
              onClick={handleSaveProfileCV}
              disabled={!cvData}
              className="flex items-center justify-center w-10 h-10 rounded-lg bg-green-100 hover:bg-green-200 text-green-700 transition-colors disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
            </button>
          </Tooltip>
          <Tooltip title="Manage library">
            <button
              onClick={() => setLibraryOpen(true)}
              className="flex items-center justify-center w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
            >
              <span className="text-sm">Lib</span>
            </button>
          </Tooltip>
        </div>

        <button
          onClick={() => setVisible(true)}
          disabled={isSaving || isAutoSaving}
          className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-100 hover:bg-blue-200 text-blue-700 transition-colors disabled:opacity-50"
        >
          <RibbonIcon />
        </button>
        <CVPDFExport
          cvData={cvData || ({} as CVData)}
          template={selectedTemplate}
        />
      </div>
    ),
    [
      autoSaveEnabled,
      isAutoSaving,
      unsavedChanges,
      lastSaved,
      realTimePreviewEnabled,
      previewMode,
      togglePreviewMode,
      handleManualSave,
      isSaving,
      handleExportAsPDF,
      selectedTemplate,
    ]
  );

  return (
    <DashboardLayout
      rightNavContent={rightNavContent}
      sidebarConfig={{
        activeSection,
        onSectionChange: setActiveSection,
      }}
    >
      <div
        className={`transition-all duration-300 ${
          !previewMode && realTimePreviewEnabled
            ? "grid grid-cols-1 lg:grid-cols-2"
            : "block"
        } gap-6 md:gap-8`}
      >
        {!previewMode && (
          <div
            className={`space-y-6 ${
              !realTimePreviewEnabled && "max-w-4xl mx-auto w-full"
            }`}
          >
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 transition-all duration-300 hover:shadow-xl">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                    <span className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white w-10 h-10 rounded-xl flex items-center justify-center mr-3 shadow-md">
                      {activeSection.charAt(0)}
                    </span>
                    {activeSection}
                  </h2>
                </div>
                <p className="text-gray-500 text-sm ml-13">
                  Fill in your {activeSection.toLowerCase()} details
                </p>
              </div>
              <CVForms
                data={cvData || ({} as CVData)}
                onChange={handleDataChange}
                activeSection={activeSection}
              />
            </div>
          </div>
        )}

        {realTimePreviewEnabled && (
          <div
            className={`${
              previewMode ? "max-w-4xl mx-auto" : "lg:sticky h-fit top-8"
            }`}
            id="cv-preview-mobile"
          >
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 transition-all duration-300 hover:shadow-xl">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">CV Preview</h2>
          </div>
          <div ref={previewRef} className="p-4">
            <CVPreviews
              data={cvData || ({} as CVData)}
              template={selectedTemplate}
            />
          </div>
        </div>
      </div>
        )}
      </div>

      {/* --- MODIFIED --- */}
      {/* The style is now dynamic. On mobile screens (width < 768px), the bottom will be 80px.
          Otherwise, it will fall back to the default of 24px. */}

      <FloatButton.Group
        trigger="click"
        type="primary"
        style={{ right: 24, bottom: isMobile ? 80 : 24 }}
        icon={<Save />}
      >
        <Tooltip title="Export as PDF" placement="left">
          <FloatButton
            icon={<ArrowDownToLine size={16} />}
            onClick={handleExportAsPDF}
          />
        </Tooltip>
        <Tooltip title="Manual Save" placement="left">
          <FloatButton icon={<Save size={16} />} onClick={handleManualSave} />
        </Tooltip>

        <Tooltip title="AI Resume" placement="left">
          <FloatButton
            icon={<RibbonIcon size={16} />}
            onClick={() => {
              setVisible(true);
            }}
          />
        </Tooltip>

        {realTimePreviewEnabled && (
          <Tooltip
            title={previewMode ? "Show Editor" : "Preview Only"}
            placement="left"
          >
            <FloatButton
              className="lg:hidden"
              icon={previewMode ? <Eye size={16} /> : <EyeOff size={16} />}
              onClick={togglePreviewMode}
            />
          </Tooltip>
        )}
      </FloatButton.Group>
      <GenerateCvModal visible={visible} onClose={() => setVisible(false)} />

      <Drawer
        title="Library"
        placement="right"
        width={360}
        onClose={() => setLibraryOpen(false)}
        open={libraryOpen}
      >
        <div className="space-y-4">
          <div>
            <h4>Work Experience</h4>
            {(cvData?.workExperience || []).map((item) => (
              <div
                key={item.id}
                style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}
              >
                <span>{item.position || item.company || "Untitled"}</span>
                <Checkbox
                  checked={item.include !== false}
                  onChange={(e) =>
                    updateIncludeFlag("workExperience", INCLUDE_KEYS.work, item.id, e.target.checked)
                  }
                />
              </div>
            ))}
          </div>
          <Divider />
          <div>
            <h4>Education</h4>
            {(cvData?.education || []).map((item) => (
              <div
                key={item.id}
                style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}
              >
                <span>{item.degreeTitle || "Untitled"}</span>
                <Checkbox
                  checked={item.include !== false}
                  onChange={(e) =>
                    updateIncludeFlag("education", INCLUDE_KEYS.edu, item.id, e.target.checked)
                  }
                />
              </div>
            ))}
          </div>
          <Divider />
          <div>
            <h4>Projects</h4>
            {(cvData?.projects || []).map((item) => (
              <div
                key={item.id}
                style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}
              >
                <span>{item.title || "Untitled"}</span>
                <Checkbox
                  checked={item.include !== false}
                  onChange={(e) =>
                    updateIncludeFlag("projects", INCLUDE_KEYS.proj, item.id, e.target.checked)
                  }
                />
              </div>
            ))}
          </div>
          <Divider />
          <div>
            <h4>Skills</h4>
            {(cvData?.skills || []).map((item) => (
              <div
                key={item.id}
                style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}
              >
                <span>{item.category || "Untitled"}</span>
                <Checkbox
                  checked={item.include !== false}
                  onChange={(e) =>
                    updateIncludeFlag("skills", INCLUDE_KEYS.skill, item.id, e.target.checked)
                  }
                />
              </div>
            ))}
          </div>
        </div>
      </Drawer>
    </DashboardLayout>
  );
};
