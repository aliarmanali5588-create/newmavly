import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, Check, ChevronRight, X } from 'lucide-react';
import {
  COLOR_PALETTE_PRESETS,
  FONT_PRESETS,
  THEME_PRESETS,
  type ColorPalettePreset,
  type FontPreset,
  type StyleSubScreen,
  type ThemePreset,
} from './workspaceData';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

interface WorkspaceStylePanelProps {
  subScreen: StyleSubScreen;
  onChangeSubScreen: (next: StyleSubScreen) => void;
  onCloseStylePanel: () => void;
  selectedTheme: ThemePreset;
  onSelectTheme: (theme: ThemePreset) => void;
  selectedPalette: ColorPalettePreset;
  onSelectPalette: (palette: ColorPalettePreset) => void;
  selectedFont: FontPreset;
  onSelectFont: (font: FontPreset) => void;
}

export const WorkspaceStylePanel: React.FC<WorkspaceStylePanelProps> = ({
  subScreen,
  onChangeSubScreen,
  onCloseStylePanel,
  selectedTheme,
  onSelectTheme,
  selectedPalette,
  onSelectPalette,
  selectedFont,
  onSelectFont,
}) => {
  const shouldReduceMotion = useReducedMotion();

  const headerTitle =
    subScreen === 'theme'
      ? 'Theme'
      : subScreen === 'color'
        ? 'Color Theme'
        : subScreen === 'fonts'
          ? 'Site Fonts'
          : 'Style';

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[#FFFFFF]">
      {/* Style Panel Header */}
      <div className="flex h-[52px] shrink-0 items-center justify-between border-b border-[rgba(24,28,25,0.08)] px-4">
        <div className="flex items-center gap-2">
          {subScreen !== 'overview' && (
            <button
              type="button"
              onClick={() => onChangeSubScreen('overview')}
              aria-label="Back to Style overview"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] text-[#424A43] transition-colors duration-150 hover:border-[#576A5A]/45 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.85} />
            </button>
          )}
          <h2 className="text-[14.5px] font-semibold tracking-[-0.01em] text-[#181C19]">
            {headerTitle}
          </h2>
        </div>

        <button
          type="button"
          onClick={onCloseStylePanel}
          aria-label="Close Style panel"
          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[#778078] transition-colors duration-150 hover:bg-[#DEE5DD]/45 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
        >
          <X className="h-4 w-4" strokeWidth={1.85} />
        </button>
      </div>

      {/* Scrollable Style Body */}
      <div className="flex-1 overflow-y-auto overscroll-y-contain p-4">
        {subScreen === 'overview' && (
          <motion.div
            key="style-overview"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.18, ease: easeMinimal }}
            className="space-y-3.5"
          >
            {/* 1. Theme Overview Card */}
            <button
              type="button"
              onClick={() => onChangeSubScreen('theme')}
              className="group w-full cursor-pointer rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] p-4 text-left transition-colors duration-150 hover:border-[#576A5A]/50 hover:bg-[#FFFFFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#576A5A]">
                    Theme
                  </span>
                  <p className="mt-0.5 text-[13.5px] font-semibold text-[#181C19]">
                    {selectedTheme.name}
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 text-[#778078] transition-colors group-hover:text-[#576A5A]" />
              </div>

              {/* Theme Visual Preview */}
              <div
                className={`mt-3 ${selectedTheme.radiusClass} ${selectedTheme.borderWidthClass} p-3`}
                style={{
                  backgroundColor: selectedPalette.surface,
                  borderColor: selectedPalette.border,
                }}
              >
                <p
                  className="text-[13px] font-semibold"
                  style={{
                    color: selectedPalette.text,
                    fontFamily: selectedFont.headingFamily,
                    letterSpacing: selectedTheme.headingTracking,
                  }}
                >
                  Architectural Headline
                </p>
                <p
                  className="mt-0.5 text-[11px]"
                  style={{
                    color: selectedPalette.muted,
                    fontFamily: selectedFont.bodyFamily,
                  }}
                >
                  Balanced editorial framing &amp; surfaces
                </p>
                <div className="mt-2.5 flex items-center gap-2">
                  <span
                    className={`px-2.5 py-1 text-[11px] font-medium ${selectedTheme.buttonRadiusClass}`}
                    style={{
                      backgroundColor: selectedPalette.accent,
                      color: selectedPalette.accentContrast,
                    }}
                  >
                    Primary
                  </span>
                  <span
                    className={`border px-2.5 py-1 text-[11px] font-medium ${selectedTheme.buttonRadiusClass}`}
                    style={{
                      backgroundColor: selectedPalette.surface,
                      color: selectedPalette.text,
                      borderColor: selectedPalette.border,
                    }}
                  >
                    Secondary
                  </span>
                </div>
              </div>
            </button>

            {/* 2. Color Theme Overview Card */}
            <button
              type="button"
              onClick={() => onChangeSubScreen('color')}
              className="group w-full cursor-pointer rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] p-4 text-left transition-colors duration-150 hover:border-[#576A5A]/50 hover:bg-[#FFFFFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#576A5A]">
                    Color Theme
                  </span>
                  <p className="mt-0.5 text-[13.5px] font-semibold text-[#181C19]">
                    {selectedPalette.name}
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 text-[#778078] transition-colors group-hover:text-[#576A5A]" />
              </div>

              <div className="mt-3 grid grid-cols-5 gap-1.5">
                {selectedPalette.swatches.map((swatch) => (
                  <div key={swatch.label}>
                    <div
                      className="h-6 w-full rounded-md border border-[rgba(24,28,25,0.12)]"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <span className="mt-1 block truncate font-mono text-[9.5px] text-[#778078]">
                      {swatch.hex}
                    </span>
                  </div>
                ))}
              </div>
            </button>

            {/* 3. Site Fonts Overview Card */}
            <button
              type="button"
              onClick={() => onChangeSubScreen('fonts')}
              className="group w-full cursor-pointer rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] p-4 text-left transition-colors duration-150 hover:border-[#576A5A]/50 hover:bg-[#FFFFFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#576A5A]">
                    Site Fonts
                  </span>
                  <p className="mt-0.5 text-[13.5px] font-semibold text-[#181C19]">
                    {selectedFont.label}
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 text-[#778078] transition-colors group-hover:text-[#576A5A]" />
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2.5 rounded-lg border border-[rgba(24,28,25,0.08)] bg-[#FFFFFF] p-3">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.05em] text-[#778078]">
                    Heading
                  </span>
                  <span
                    className="mt-0.5 block text-[13px] font-semibold text-[#181C19]"
                    style={{ fontFamily: selectedFont.headingFamily }}
                  >
                    {selectedFont.headingFont}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.05em] text-[#778078]">
                    Body
                  </span>
                  <span
                    className="mt-0.5 block text-[13px] text-[#424A43]"
                    style={{ fontFamily: selectedFont.bodyFamily }}
                  >
                    {selectedFont.bodyFont}
                  </span>
                </div>
              </div>
            </button>
          </motion.div>
        )}

        {/* Detailed Theme Screen */}
        {subScreen === 'theme' && (
          <motion.div
            key="style-theme"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.18, ease: easeMinimal }}
            className="space-y-4"
          >
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#778078]">
                Current Theme Preview
              </p>
              <div
                className={`mt-2 ${selectedTheme.radiusClass} ${selectedTheme.borderWidthClass} p-3.5`}
                style={{
                  backgroundColor: selectedPalette.background,
                  borderColor: selectedPalette.border,
                }}
              >
                <div
                  className={`${selectedTheme.radiusClass} ${selectedTheme.borderWidthClass} p-3`}
                  style={{
                    backgroundColor: selectedPalette.surface,
                    borderColor: selectedPalette.border,
                  }}
                >
                  <p
                    className="text-[14px] font-semibold"
                    style={{
                      color: selectedPalette.text,
                      fontFamily: selectedFont.headingFamily,
                      letterSpacing: selectedTheme.headingTracking,
                    }}
                  >
                    {selectedTheme.name}
                  </p>
                  <p
                    className="mt-1 text-[11.5px]"
                    style={{ color: selectedPalette.muted }}
                  >
                    {selectedTheme.subtitle}
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <span
                      className={`px-2.5 py-1 text-[11px] font-medium ${selectedTheme.buttonRadiusClass}`}
                      style={{
                        backgroundColor: selectedPalette.accent,
                        color: selectedPalette.accentContrast,
                      }}
                    >
                      Primary action
                    </span>
                    <span
                      className={`border px-2.5 py-1 text-[11px] font-medium ${selectedTheme.buttonRadiusClass}`}
                      style={{
                        backgroundColor: selectedPalette.surface,
                        color: selectedPalette.text,
                        borderColor: selectedPalette.border,
                      }}
                    >
                      Secondary
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#778078]">
                Theme Presets
              </p>
              <div className="mt-2 space-y-2.5">
                {THEME_PRESETS.map((preset) => {
                  const active = preset.id === selectedTheme.id;

                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => onSelectTheme(preset)}
                      className={`w-full cursor-pointer rounded-xl border p-3.5 text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] ${
                        active
                          ? 'border-[#576A5A] bg-[#DEE5DD]/30'
                          : 'border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] hover:border-[#576A5A]/45'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13.5px] font-semibold text-[#181C19]">
                          {preset.name}
                        </span>
                        {active && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#576A5A]">
                            <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                            <span>Active</span>
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-[12px] text-[#778078]">
                        {preset.subtitle}
                      </p>

                      {/* Mini Theme Demonstration */}
                      <div
                        className={`mt-3 flex items-center justify-between gap-2 ${preset.radiusClass} ${preset.borderWidthClass} px-3 py-2`}
                        style={{
                          backgroundColor: selectedPalette.background,
                          borderColor: selectedPalette.border,
                        }}
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className="h-4 w-4 rounded-sm border border-[rgba(24,28,25,0.12)]"
                            style={{ backgroundColor: selectedPalette.surface }}
                          />
                          <span
                            className="text-[11.5px] font-semibold"
                            style={{
                              color: selectedPalette.text,
                              letterSpacing: preset.headingTracking,
                            }}
                          >
                            Heading
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`px-2 py-0.5 text-[10px] font-medium ${preset.buttonRadiusClass}`}
                            style={{
                              backgroundColor: selectedPalette.accent,
                              color: selectedPalette.accentContrast,
                            }}
                          >
                            Primary
                          </span>
                          <span
                            className={`border px-2 py-0.5 text-[10px] font-medium ${preset.buttonRadiusClass}`}
                            style={{
                              backgroundColor: selectedPalette.surface,
                              color: selectedPalette.text,
                              borderColor: selectedPalette.border,
                            }}
                          >
                            Secondary
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-[11.5px] text-[#778078]">
                Preview styling applies locally to the illustrative website
                preview only.
              </p>
            </div>
          </motion.div>
        )}

        {/* Detailed Color Theme Screen */}
        {subScreen === 'color' && (
          <motion.div
            key="style-color"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.18, ease: easeMinimal }}
            className="space-y-5"
          >
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#778078]">
                Current Color Palette
              </p>
              <div className="mt-2 rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] p-3.5">
                <p className="text-[13.5px] font-semibold text-[#181C19]">
                  {selectedPalette.name}
                </p>
                <p className="mt-0.5 text-[12px] text-[#778078]">
                  {selectedPalette.description}
                </p>

                <div className="mt-3 grid grid-cols-5 gap-1.5">
                  {selectedPalette.swatches.map((swatch) => (
                    <div key={swatch.label} className="min-w-0 text-center">
                      <div
                        className="h-8 w-full rounded-md border border-[rgba(24,28,25,0.12)]"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span className="mt-1 block truncate text-[10px] font-medium text-[#424A43]">
                        {swatch.label}
                      </span>
                      <span className="block truncate font-mono text-[9.5px] text-[#778078]">
                        {swatch.hex}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#778078]">
                Color Palettes
              </p>
              <div className="mt-2 space-y-2.5">
                {COLOR_PALETTE_PRESETS.map((palette) => {
                  const active = palette.id === selectedPalette.id;

                  return (
                    <button
                      key={palette.id}
                      type="button"
                      onClick={() => onSelectPalette(palette)}
                      className={`w-full cursor-pointer rounded-xl border p-3.5 text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] ${
                        active
                          ? 'border-[#576A5A] bg-[#DEE5DD]/25'
                          : 'border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] hover:border-[#576A5A]/45'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13px] font-semibold text-[#181C19]">
                          {palette.name}
                        </span>
                        {active && (
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#576A5A] text-[#FFFFFF]">
                            <Check className="h-3 w-3" strokeWidth={2.4} />
                          </span>
                        )}
                      </div>

                      <div className="mt-2.5 flex h-6 w-full overflow-hidden rounded-lg border border-[rgba(24,28,25,0.10)]">
                        {palette.swatches.map((swatch) => (
                          <div
                            key={`${palette.id}-${swatch.label}`}
                            className="flex-1"
                            style={{ backgroundColor: swatch.hex }}
                            title={`${swatch.label}: ${swatch.hex}`}
                          />
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* Detailed Site Fonts Screen */}
        {subScreen === 'fonts' && (
          <motion.div
            key="style-fonts"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.18, ease: easeMinimal }}
            className="space-y-5"
          >
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#778078]">
                Current Font Combination
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2.5 rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] p-3.5">
                <div className="rounded-lg border border-[rgba(24,28,25,0.08)] bg-[#FFFFFF] p-2.5">
                  <span className="block text-[10.5px] uppercase tracking-[0.05em] text-[#778078]">
                    Heading font
                  </span>
                  <span
                    className="mt-1 block text-[14.5px] font-semibold text-[#181C19]"
                    style={{ fontFamily: selectedFont.headingFamily }}
                  >
                    {selectedFont.headingFont}
                  </span>
                </div>
                <div className="rounded-lg border border-[rgba(24,28,25,0.08)] bg-[#FFFFFF] p-2.5">
                  <span className="block text-[10.5px] uppercase tracking-[0.05em] text-[#778078]">
                    Body text font
                  </span>
                  <span
                    className="mt-1 block text-[14.5px] text-[#424A43]"
                    style={{ fontFamily: selectedFont.bodyFamily }}
                  >
                    {selectedFont.bodyFont}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#778078]">
                Font Combination Presets
              </p>
              <div className="mt-2 space-y-2">
                {FONT_PRESETS.map((preset) => {
                  const active = preset.id === selectedFont.id;

                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => onSelectFont(preset)}
                      className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] ${
                        active
                          ? 'border-[#576A5A] bg-[#DEE5DD]/30'
                          : 'border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] hover:border-[#576A5A]/45'
                      }`}
                    >
                      <div>
                        <p
                          className="text-[14px] font-semibold text-[#181C19]"
                          style={{ fontFamily: preset.headingFamily }}
                        >
                          {preset.headingFont}{' '}
                          <span className="font-normal text-[#778078]">+</span>{' '}
                          <span
                            className="font-medium text-[#424A43]"
                            style={{ fontFamily: preset.bodyFamily }}
                          >
                            {preset.bodyFont}
                          </span>
                        </p>
                        <p className="mt-0.5 text-[11.5px] text-[#778078]">
                          Heading: {preset.headingFont} · Body:{' '}
                          {preset.bodyFont}
                        </p>
                      </div>

                      {active && (
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#576A5A] text-[#FFFFFF]">
                          <Check className="h-3 w-3" strokeWidth={2.4} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
