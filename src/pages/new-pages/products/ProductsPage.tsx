import { HomeOutlined, PieChartOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import { PageHeader } from "../../../components";
import { DASHBOARD_ITEMS } from "../../../constants";

export default function ProductsPage() {
  return (
    <div>
        <PageHeader
        title="projects dashboard"
        breadcrumbs={[
          {
            title: (
              <>
                <HomeOutlined />
                <span>home</span>
              </>
            ),
            path: '/',
          },
          {
            title: (
              <>
                <PieChartOutlined />
                <span>dashboards</span>
              </>
            ),
            menu: {
              items: DASHBOARD_ITEMS.map((d) => ({
                key: d.title,
                title: <Link to={d.path}>{d.title}</Link>,
              })),
            },
          },
          {
            title: 'projects',
          },
        ]}
      />
      ProductsPage</div>
  )
}
