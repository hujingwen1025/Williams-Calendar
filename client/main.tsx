import React from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/geist/400.css";
import "@fontsource/geist/500.css";
import "@fontsource/hedvig-letters-serif/400.css";
import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/classic/theme.css";
import "./styles.css";
import { I18nProvider, useI18n } from "./i18n";
import { App } from "./App";
function CalendarError() {
  const { t } = useI18n();
  return (
    <main className="fatal">
      <h1>{t("The calendar could not open.")}</h1>
      <p>{t("Reload the page to try again.")}</p>
      <button className="button" onClick={() => location.reload()}>
        {t("Reload calendar")}
      </button>
    </main>
  );
}
class ErrorBoundary extends React.Component<
  React.PropsWithChildren,
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <CalendarError /> : this.props.children;
  }
}
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <I18nProvider>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </I18nProvider>
  </React.StrictMode>,
);
