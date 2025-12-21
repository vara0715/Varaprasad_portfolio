export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  readTime: string;
  featured: boolean;
  tags: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: "rainfall-trends-india-analysis",
    title: "Rainfall Trends in India Analysis with Python",
    excerpt: "A comprehensive analysis of India's rainfall patterns from 1901-2015 using Python, exploring seasonal trends, climate change impacts, and forecasting future patterns.",
    date: "2024-01-20",
    category: "Data Science",
    readTime: "15 min read",
    featured: true,
    tags: ["Python", "Data Analysis", "Climate", "Time Series", "Forecasting"],
    content: `
# Rainfall Trends in India Analysis with Python

Rainfall is a critical element of India's climate system, which impacts agriculture, water resources, and the overall economy. Understanding rainfall patterns over time is essential for effective planning in sectors like agriculture, disaster management, and urban water supply. So, if you want to learn how to analyze rainfall trends in a country, this article is for you. In this article, I'll take you through the task of Rainfall Trends in India Analysis with Python.

## Rainfall Trends in India Analysis: Overview and Dataset

In this analysis, we aim to uncover long-term trends, seasonal patterns, and anomalies in India's rainfall data. We will examine historical rainfall trends, detect years with extreme or deficient rainfall, explore relationships between seasonal and annual rainfall, and forecast future rainfall using time series models.

For this analysis, we rely on a dataset containing monthly, seasonal, and annual rainfall measurements spanning over a century. I found an ideal dataset for this task, which includes monthly rainfall values, seasonal aggregations (e.g., monsoon rainfall), and annual totals, all of which are essential for understanding variability, detecting anomalies, and predicting future trends.

## Getting Started with the Data

Now, we will begin by loading and exploring the dataset, which contains rainfall data for India from 1901 to 2015. Each record provides monthly, seasonal, and annual rainfall measurements. This data is critical for understanding long-term trends, seasonal variations, and extreme weather events:

\`\`\`python
import pandas as pd

rainfall_data = pd.read_csv("rainfall_area-wt_India_1901-2015.csv")
print(rainfall_data.head())
\`\`\`

## Analyzing Annual Rainfall Trends Over Time

To understand the broader trends, we will plot three plots:

1. We will plot annual rainfall over time and compare it with the overall mean. This helps identify whether there is a noticeable long-term trend, such as an increase or decrease in rainfall over the years.
2. We will calculate the average rainfall for each month across all years. And by plotting a bar chart, we can identify the months with the highest and lowest average rainfall.
3. Next, we will analyze seasonal rainfall by aggregating rainfall data into four seasons: Jan-Feb, Mar-May, Jun-Sep (Monsoon), and Oct-Dec.

Let's visualize these plots to get started with rainfall trends in India analysis:

\`\`\`python
import plotly.graph_objects as go
import plotly.express as px

# analyze trends in annual rainfall over time
annual_rainfall = rainfall_data[['YEAR', 'ANNUAL']]

fig_annual = go.Figure()
fig_annual.add_trace(go.Scatter(
    x=annual_rainfall['YEAR'],
    y=annual_rainfall['ANNUAL'],
    mode='lines',
    name='Annual Rainfall',
    line=dict(color='blue', width=2),
    opacity=0.7
))
fig_annual.add_trace(go.Scatter(
    x=annual_rainfall['YEAR'],
    y=[annual_rainfall['ANNUAL'].mean()] * len(annual_rainfall),
    mode='lines',
    name='Mean Rainfall',
    line=dict(color='red', dash='dash')
))
fig_annual.update_layout(
    title='Trend in Annual Rainfall in India (1901-2015)',
    xaxis_title='Year',
    yaxis_title='Rainfall (mm)',
    template='plotly_white',
    legend=dict(title="Legend"),
    height=500
)
fig_annual.show()
\`\`\`

The above graph shows significant year-to-year variability in India's annual rainfall, with no apparent long-term upward or downward trend over the century. The red dashed line indicates the mean rainfall, around which the annual rainfall oscillates. Notable peaks and troughs highlight extreme rainfall events and dry years.

## Monthly and Seasonal Analysis

\`\`\`python
# identify months with the highest and lowest rainfall on average
monthly_columns = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
monthly_avg = rainfall_data[monthly_columns].mean()

highest_rainfall_month = monthly_avg.idxmax()
lowest_rainfall_month = monthly_avg.idxmin()

fig_monthly = px.bar(
    x=monthly_avg.index,
    y=monthly_avg.values,
    labels={'x': 'Month', 'y': 'Rainfall (mm)'},
    title='Average Monthly Rainfall in India (1901-2015)',
    text=monthly_avg.values
)
fig_monthly.show()
\`\`\`

This bar chart illustrates a highly uneven distribution of rainfall across months, with July and August receiving the highest average rainfall. The red dashed line represents the mean monthly rainfall, showing that most months receive rainfall below the average, except during the monsoon months (June to September).

## Assessing Climate Change Impact

Now, we will calculate a 10-year rolling average of annual rainfall to identify long-term trends and smooth out short-term variations. This will help assess the potential impact of climate change on rainfall patterns:

\`\`\`python
# calculating rolling averages to assess climate change impact
rainfall_data['10-Year Rolling Avg'] = rainfall_data['ANNUAL'].rolling(window=10).mean()

fig_climate_change = go.Figure()

fig_climate_change.add_trace(go.Scatter(
    x=rainfall_data['YEAR'],
    y=rainfall_data['ANNUAL'],
    mode='lines',
    name='Annual Rainfall',
    line=dict(color='blue', width=2),
    opacity=0.6
))

fig_climate_change.add_trace(go.Scatter(
    x=rainfall_data['YEAR'],
    y=rainfall_data['10-Year Rolling Avg'],
    mode='lines',
    name='10-Year Rolling Avg',
    line=dict(color='red', width=3)
))

fig_climate_change.show()
\`\`\`

This graph shows the annual rainfall trends in India (blue line) and a 10-year rolling average (red line) to identify long-term patterns. While annual rainfall exhibits significant variability, the 10-year rolling average indicates a slight downward trend post-1960, which suggests a possible impact of climate change on rainfall distribution.

## Detecting Anomalies

Using an Isolation Forest algorithm, we will identify anomalies in both annual and monthly rainfall. This will highlight specific years or months with unusual rainfall patterns:

\`\`\`python
from sklearn.ensemble import IsolationForest

# detect anomalous rainfall years based on annual data
isolation_forest = IsolationForest(contamination=0.05, random_state=42)
rainfall_data['Annual_Anomaly'] = isolation_forest.fit_predict(rainfall_data[['ANNUAL']])

# identify anomalies in annual rainfall
annual_anomalies = rainfall_data[rainfall_data['Annual_Anomaly'] == -1]
\`\`\`

The analysis identifies significant drought years and extreme rainfall years based on deviations from the mean annual rainfall. This emphasizes the critical role of the monsoon in India's overall rainfall dynamics.

## Forecasting Future Rainfall

Finally, we use the Prophet library to forecast annual rainfall for the next 20 years:

\`\`\`python
from prophet import Prophet

# Prepare the data for Prophet
rainfall_data['DATE'] = pd.to_datetime(rainfall_data['YEAR'], format='%Y')
annual_rainfall_ts = rainfall_data.set_index('DATE')['ANNUAL']
prophet_data = annual_rainfall_ts.reset_index()
prophet_data.columns = ['ds', 'y']

prophet_model = Prophet()
prophet_model.fit(prophet_data)

# create a future dataframe for the next 20 years
future = prophet_model.make_future_dataframe(periods=20, freq='Y')
forecast = prophet_model.predict(future)
\`\`\`

The forecast reveals a slight decline in annual rainfall over time, with notable year-to-year variability. The model captures the variability well but highlights that future rainfall may continue to slightly decrease, which emphasizes the need for adaptive strategies to manage potential water resource challenges.

## Conclusion

This comprehensive analysis of India's rainfall patterns from 1901-2015 reveals:

- Significant year-to-year variability with no strong long-term trend
- Dominance of monsoon season (June-September) in annual rainfall
- Identification of drought and extreme rainfall years
- Potential slight declining trend in recent decades
- Forecasted continuation of this pattern

Understanding these patterns is crucial for water resource management, agricultural planning, and climate adaptation strategies in India.
`
  },
  {
    id: "azure-etl-pipelines",
    title: "Building Real-time ETL Pipelines with Azure Data Factory",
    excerpt: "A comprehensive guide to creating robust data pipelines that handle millions of records daily",
    date: "2024-01-15",
    category: "Data Engineering",
    readTime: "8 min read",
    featured: true,
    tags: ["Azure", "ETL", "Data Factory", "Real-time"],
    content: "# Building Real-time ETL Pipelines with Azure Data Factory\n\nContent coming soon..."
  },
  {
    id: "ml-deployment-azure",
    title: "Machine Learning Model Deployment on Azure ML",
    excerpt: "Step-by-step tutorial on deploying ML models to production with automated monitoring",
    date: "2024-01-08",
    category: "AI/ML",
    readTime: "12 min read",
    featured: true,
    tags: ["Azure ML", "MLOps", "Deployment"],
    content: "# Machine Learning Model Deployment on Azure ML\n\nContent coming soon..."
  },
  {
    id: "advanced-sql-techniques",
    title: "Advanced SQL Techniques for Data Analysis",
    excerpt: "Window functions, CTEs, and advanced joins that every data analyst should know",
    date: "2024-01-02",
    category: "SQL Tips",
    readTime: "6 min read",
    featured: false,
    tags: ["SQL", "Data Analysis", "Window Functions"],
    content: "# Advanced SQL Techniques for Data Analysis\n\nContent coming soon..."
  },
  {
    id: "power-bi-optimization",
    title: "Power BI Performance Optimization Tips",
    excerpt: "Best practices to make your dashboards load faster and perform better",
    date: "2023-12-28",
    category: "Data Analytics",
    readTime: "10 min read",
    featured: false,
    tags: ["Power BI", "Performance", "Optimization"],
    content: "# Power BI Performance Optimization Tips\n\nContent coming soon..."
  },
  {
    id: "insurance-fraud-detection",
    title: "Insurance Fraud Detection: A Case Study",
    excerpt: "How we achieved 94% accuracy in detecting fraudulent claims using ensemble methods",
    date: "2023-12-20",
    category: "Case Studies",
    readTime: "15 min read",
    featured: true,
    tags: ["Machine Learning", "Fraud Detection", "Case Study"],
    content: "# Insurance Fraud Detection: A Case Study\n\nContent coming soon..."
  },
  {
    id: "dataops-best-practices",
    title: "DataOps Best Practices for Modern Teams",
    excerpt: "Implementing CI/CD for data pipelines and ensuring data quality at scale",
    date: "2023-12-15",
    category: "DataOps",
    readTime: "9 min read",
    featured: false,
    tags: ["DataOps", "CI/CD", "Data Quality"],
    content: "# DataOps Best Practices for Modern Teams\n\nContent coming soon..."
  }
];

export const getBlogPost = (id: string): BlogPost | undefined => {
  return blogPosts.find(post => post.id === id);
};

export const getFeaturedPosts = (): BlogPost[] => {
  return blogPosts.filter(post => post.featured);
};

export const getRecentPosts = (): BlogPost[] => {
  return blogPosts.filter(post => !post.featured);
};