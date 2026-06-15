import { BarChart} from '@mui/x-charts/BarChart';
import Container from '@mui/material/Container';
import { tGroup } from "../groupdata";
import * as React from 'react';
import SettingChart from './SettingChart';
import { LineChart} from '@mui/x-charts/LineChart';


type GroupProps = {
 data: tGroup;
};

function GroupChart({ data }: GroupProps) {
    const [isBar, setIsBar] = React.useState(true);
  const chartSetting = {
      yAxis: [{ label: 'Стоимость' }],
      height: 400,
    };
    
    const [series, setSeries] = React.useState({
        'Максимальная стоимость': true,
        'Средняя стоимость': false,
        'Минимальная стоимость': false,
    });

    const activeCount = Object.values(series).filter(Boolean).length;
    let seriesY = Object.entries(series)
        .filter(item => item[1] == true)
        .map(item => {
        return {"dataKey": item[0], "label": item[0], barLabel: activeCount > 1 ? undefined : ("value" as const)}
        });
  return(
    <Container maxWidth="lg">
    {isBar ? (
      <BarChart
        dataset={ data }
        xAxis={[{ scaleType: 'band', dataKey: 'Группа' }]}
        series={seriesY}
        slotProps={{
          legend: {
            position: { vertical: 'bottom', horizontal: 'center' },
          },
        }}
        {...chartSetting}
      />
    ) : (
      <LineChart
        dataset={ data }
        xAxis={[{ scaleType: 'band', dataKey: 'Группа' }]}
        series={ seriesY}
        slotProps={{
          legend: {
            position: { vertical: 'bottom', horizontal: 'center' },
          },
        }}
        {...chartSetting}
      />)}
      <SettingChart series={ series } setSeries={ setSeries } isBar={isBar} setIsBar={setIsBar} />
    </Container>
  )
}
export default GroupChart;