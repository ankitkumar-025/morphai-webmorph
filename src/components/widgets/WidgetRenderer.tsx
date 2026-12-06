import React from 'react';
import type { ConfiguredWidget } from '../../types/widget';
import {
  ClvMetricsPanelWidget,
  CustomerActivityTableWidget,
  CustomerOverviewKpiWidget,
  CustomerSegmentationChartWidget,
  InactiveCustomersPanelWidget,
  NewVsReturningChartWidget,
  RetentionCohortChartWidget,
} from './CustomerWidgets';
import {
  CriticalAlertsBannerWidget,
  OperationalPerformanceChartWidget,
  PendingUrgentTasksWidget,
  PriorityDistributionChartWidget,
  RecentIncidentsFeedWidget,
  RecommendedActionsPanelWidget,
} from './OperationsWidgets';
import {
  KpiOverviewWidget,
  QuickActivityFeedWidget,
  RevenuePulseMiniWidget,
  SystemHealthBarWidget,
} from './OverviewWidgets';
import {
  ProductPerformanceChartWidget,
  RegionalPerformanceChartWidget,
  ReportPreviewExportWidget,
  RevenueOverviewKpiWidget,
  SalesComparisonCardWidget,
  SalesTrendChartWidget,
  TopProductsTableWidget,
} from './SalesProductWidgets';
import {
  ErrorCategoryChartWidget,
  ErrorTimelineChartWidget,
  FailedTxKpiWidget,
  FailedTxTableWidget,
  RelatedEventsLogWidget,
  RootCausePanelWidget,
  TxResolutionPanelWidget,
  TxSuccessRateChartWidget,
} from './TransactionWidgets';
import { WidgetCardShell } from './WidgetCardShell';

interface WidgetRendererProps {
  widget: ConfiguredWidget;
}

const WIDGET_MAP: Record<string, React.FC> = {
  'kpi-overview': KpiOverviewWidget,
  'revenue-pulse-mini': RevenuePulseMiniWidget,
  'quick-activity-feed': QuickActivityFeedWidget,
  'system-health-bar': SystemHealthBarWidget,

  'failed-tx-kpi': FailedTxKpiWidget,
  'tx-success-rate-chart': TxSuccessRateChartWidget,
  'error-category-chart': ErrorCategoryChartWidget,
  'failed-tx-table': FailedTxTableWidget,
  'error-timeline-chart': ErrorTimelineChartWidget,
  'root-cause-panel': RootCausePanelWidget,
  'related-events-log': RelatedEventsLogWidget,
  'tx-resolution-panel': TxResolutionPanelWidget,

  'revenue-overview-kpi': RevenueOverviewKpiWidget,
  'sales-trend-chart': SalesTrendChartWidget,
  'regional-performance-chart': RegionalPerformanceChartWidget,
  'top-products-table': TopProductsTableWidget,
  'sales-comparison-card': SalesComparisonCardWidget,
  'report-preview-export': ReportPreviewExportWidget,
  'product-performance-chart': ProductPerformanceChartWidget,

  'customer-overview-kpi': CustomerOverviewKpiWidget,
  'new-vs-returning-chart': NewVsReturningChartWidget,
  'customer-segmentation-chart': CustomerSegmentationChartWidget,
  'retention-cohort-chart': RetentionCohortChartWidget,
  'clv-metrics-panel': ClvMetricsPanelWidget,
  'inactive-customers-panel': InactiveCustomersPanelWidget,
  'customer-activity-table': CustomerActivityTableWidget,

  'critical-alerts-banner': CriticalAlertsBannerWidget,
  'pending-urgent-tasks': PendingUrgentTasksWidget,
  'priority-distribution-chart': PriorityDistributionChartWidget,
  'operational-performance-chart': OperationalPerformanceChartWidget,
  'recent-incidents-feed': RecentIncidentsFeedWidget,
  'recommended-actions-panel': RecommendedActionsPanelWidget,
};

export const WidgetRenderer: React.FC<WidgetRendererProps> = ({ widget }) => {
  const Component = WIDGET_MAP[widget.widgetId];
  if (!Component) return null;

  return (
    <WidgetCardShell config={widget}>
      <Component />
    </WidgetCardShell>
  );
};
