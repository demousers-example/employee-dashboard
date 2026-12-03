import { GridComponent, ColumnsDirective, ColumnDirective, Inject, Page, Sort, Filter, Toolbar } from '@syncfusion/ej2-react-grids'
import {
  ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject as ChartInject,
  ColumnSeries, LineSeries, Category, Legend, Tooltip, DataLabel,
} from '@syncfusion/ej2-react-charts'
import '@syncfusion/ej2-material3-theme/styles/material3.css'
import '@syncfusion/ej2-material3-theme/styles/card/card.css'
import './App.css'

const employees = [
  { id: 1001, name: 'Olivia Carter', department: 'Engineering', role: 'Senior Developer', location: 'New York', status: 'Active', joined: new Date(2021, 2, 14) },
  { id: 1002, name: 'Liam Johnson', department: 'Design', role: 'UX Designer', location: 'London', status: 'Active', joined: new Date(2022, 5, 1) },
  { id: 1003, name: 'Emma Davis', department: 'Marketing', role: 'Marketing Manager', location: 'Chicago', status: 'On Leave', joined: new Date(2020, 8, 23) },
  { id: 1004, name: 'Noah Wilson', department: 'Sales', role: 'Account Executive', location: 'Austin', status: 'Active', joined: new Date(2023, 0, 9) },
  { id: 1005, name: 'Ava Martinez', department: 'HR', role: 'HR Specialist', location: 'Madrid', status: 'Active', joined: new Date(2019, 10, 4) },
  { id: 1006, name: 'Ethan Brown', department: 'Engineering', role: 'QA Engineer', location: 'Toronto', status: 'Active', joined: new Date(2023, 3, 17) },
  { id: 1007, name: 'Sophia Lee', department: 'Finance', role: 'Financial Analyst', location: 'Singapore', status: 'Remote', joined: new Date(2022, 1, 28) },
  { id: 1008, name: 'Mason Clark', department: 'Engineering', role: 'DevOps Engineer', location: 'Berlin', status: 'Remote', joined: new Date(2021, 9, 11) },
  { id: 1009, name: 'Isabella Young', department: 'Design', role: 'Product Designer', location: 'Paris', status: 'Active', joined: new Date(2024, 0, 15) },
  { id: 1010, name: 'James Walker', department: 'Sales', role: 'Sales Manager', location: 'Dallas', status: 'On Leave', joined: new Date(2018, 6, 2) },
]

const hiring = [
  { month: 'Jan', hires: 8, exits: 3 },
  { month: 'Feb', hires: 12, exits: 4 },
  { month: 'Mar', hires: 9, exits: 5 },
  { month: 'Apr', hires: 15, exits: 2 },
  { month: 'May', hires: 11, exits: 6 },
  { month: 'Jun', hires: 18, exits: 4 },
]

const stats = [
  { label: 'Total Employees', value: 248, note: '+12 this quarter', icon: '👥', tone: 'blue' },
  { label: 'Departments', value: 8, note: 'Across 6 locations', icon: '🏢', tone: 'violet' },
  { label: 'Open Positions', value: 17, note: '5 urgent', icon: '📌', tone: 'amber' },
]

const statusTemplate = (p: { status: string }) => (
  <span className={`badge badge-${p.status.replace(' ', '').toLowerCase()}`}>{p.status}</span>
)

export default function App() {
  return (
    <main className="dashboard">
      <header className="page-header">
        <h1>Employee Dashboard</h1>
        <p>Overview of your workforce and hiring activity</p>
      </header>

      <section className="stats" aria-label="Key metrics">
        {stats.map((s) => (
          <div className="e-card stat-card" key={s.label}>
            <div className="e-card-content stat-content">
              <span className={`stat-icon tone-${s.tone}`} aria-hidden="true">{s.icon}</span>
              <div>
                <div className="stat-label">{s.label}</div>
                <div className="stat-value">{s.value}</div>
                <div className="stat-note">{s.note}</div>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="panels">
        <div className="panel panel-grid">
          <h2>Employees</h2>
          <GridComponent dataSource={employees} allowPaging allowSorting allowFiltering
            filterSettings={{ type: 'Excel' }} pageSettings={{ pageSize: 6 }}>
            <ColumnsDirective>
              <ColumnDirective field="id" headerText="ID" width="80" isPrimaryKey />
              <ColumnDirective field="name" headerText="Name" width="150" />
              <ColumnDirective field="department" headerText="Department" width="130" />
              <ColumnDirective field="role" headerText="Role" width="160" />
              <ColumnDirective field="location" headerText="Location" width="110" />
              <ColumnDirective field="status" headerText="Status" width="110" template={statusTemplate} />
              <ColumnDirective field="joined" headerText="Joined" type="date" format="yMMMd" width="115" />
            </ColumnsDirective>
            <Inject services={[Page, Sort, Filter, Toolbar]} />
          </GridComponent>
        </div>

        <div className="panel panel-chart">
          <h2>Hiring Statistics</h2>
          <ChartComponent primaryXAxis={{ valueType: 'Category', majorGridLines: { width: 0 } }}
            primaryYAxis={{ title: 'Employees', minimum: 0, lineStyle: { width: 0 } }}
            tooltip={{ enable: true, shared: true }} legendSettings={{ visible: true, position: 'Bottom' }}
            chartArea={{ border: { width: 0 } }} height="340px" palettes={['#6366f1', '#f59e0b']}>
            <ChartInject services={[ColumnSeries, LineSeries, Category, Legend, Tooltip, DataLabel]} />
            <SeriesCollectionDirective>
              <SeriesDirective dataSource={hiring} xName="month" yName="hires" name="Hires" type="Column"
                cornerRadius={{ topLeft: 6, topRight: 6 }} marker={{ dataLabel: { visible: true, position: 'Top' } }} />
              <SeriesDirective dataSource={hiring} xName="month" yName="exits" name="Exits" type="Line"
                marker={{ visible: true, width: 8, height: 8 }} width={3} />
            </SeriesCollectionDirective>
          </ChartComponent>
        </div>
      </section>
    </main>
  )
}
