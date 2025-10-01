import { LineChart, Point, Polyline, Color, Rectangle } from "line-chart";

const testPoints = [
  new Point(0, 0),
  new Point(1, 2),
  new Point(2, 1),
  new Point(3, 3),
  new Point(4, 0),
];

function getTestChart1() {
  const chart = new LineChart();

  chart.addLine(new Polyline(testPoints));

  return chart;
}

function getTestChart2() {
  const chart = new LineChart();

  chart.addLine(
    new Polyline(testPoints)
  );
  chart.autoFitViewport({ paddingX: 75, paddingY: 75 });

  return chart;
}

function getTestChart3() {
  const chart = new LineChart();

  chart.addLine(
    new Polyline(testPoints, {
      color: new Color("red"),
      thickness: 10,
    })
  );
  chart.autoFitViewport({ paddingX: 50, paddingY: 50 });

  return chart;
}

function getTestChart4() {
  const chart = new LineChart();

  chart.addLine(
    new Polyline(
      testPoints,
      {
        color: new Color("red"),
        thickness: 10,
      }
    )
  );

  chart.addLine(
    new Polyline(
      [
        new Point(0, 3),
        new Point(1, 1),
        new Point(2, 2),
        new Point(3, 0),
        new Point(4, 3),
      ],
      {
        color: new Color("blue"),
        thickness: 3,
      }
    )
  );

  chart.autoFitViewport({ paddingX: 50, paddingY: 50 });

  return chart;
}

function getTestChart5() {
  function createSlider() {
    const slider = document.createElement("input");
    slider.type = "range";
    slider.min = "0.1";
    slider.max = "10";
    slider.value = "1.5";
    slider.step = "0.01";
    slider.style.width = "500px";

    return slider;
  }

  function render(lengthOfCurve) {
    let points = [];
    for (let i = 0; i < Math.PI * lengthOfCurve ** 2; i += 0.01) {
      points.push(new Point(i, Math.sin(i) * i * 0.2));
    }
    chart.clearLines();
    chart.addLine(
      new Polyline(points, {
        color: new Color("hsl(200, 100%, 50%)"),
        thickness: 3,
      })
    );
    chart.autoFitViewport({ paddingX: 10, paddingY: 10 });
  }

  const slider = createSlider();
  const chart = new LineChart();

  render(slider.value);
  slider.addEventListener("input", (e) => {
    render(slider.value);
  });

  const chartContainer = document.createElement("div");
  chartContainer.appendChild(slider);
  chartContainer.appendChild(document.createElement("br"));
  chartContainer.appendChild(chart);

  return chartContainer;
}

function getTestChart6() {
  const chart = new LineChart();

  chart.addLine(new Polyline(testPoints, {
    thickness: 3,
  }));
  chart.autoFitViewport({ paddingX: 50, paddingY: 50 });
  chart.axisTickInterval = 200;

  return chart;
}

function getTestChart7() {
  const chart = new LineChart();

  chart.addLine(new Polyline(testPoints, {
    thickness: 3,
  }));
  chart.autoFitViewport({ paddingX: 150, paddingY: 150 });
  chart.setViewport(new Rectangle(new Point(-5, 5), new Point(5, -5)));

  return chart;
}

function addChartToDocument(name, chart) {
  const heading = document.createElement("h2");
  heading.innerText = name;
  document.body.appendChild(heading);
  document.body.appendChild(chart);
}

addChartToDocument("TC1", getTestChart1());
addChartToDocument("TC2", getTestChart4());
addChartToDocument("TC3", getTestChart3());
addChartToDocument("TC4", getTestChart5());
addChartToDocument("TC5", getTestChart2());
addChartToDocument("TC6", getTestChart6());
addChartToDocument("TC7", getTestChart7());
