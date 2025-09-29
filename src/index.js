import { LineChart, Point, Polyline, Color } from "line-chart";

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
        thickness: 5,
      }
    )
  );

  chart.autoFitViewport({ paddingX: 50, paddingY: 50 });

  return chart;
}

function getTestChart5() {
  const range = document.createElement("input");
  range.type = "range";
  range.min = "0.1";
  range.max = "10";
  range.value = "1.5";
  range.step = "0.01";
  range.style.width = "500px";
  document.body.appendChild(range);
  document.body.appendChild(document.createElement("br"));

  const chart = new LineChart();

  render();
  range.addEventListener("input", (e) => {
    render();
  });

  function render() {
    let points = [];
    for (let i = 0; i < Math.PI * range.value ** 2; i += 0.01) {
      points.push(new Point(i, Math.sin(i) * i * 0.2));
    }
    chart.clearLines();
    chart.addLine(
      new Polyline(points, {
        color: new Color("hsl(200, 100%, 50%)"),
        thickness: 5,
      })
    );
    chart.autoFitViewport({ paddingX: 10, paddingY: 10 });
  }

  return chart;
}

document.body.appendChild(getTestChart1());
document.body.appendChild(document.createElement("br"));
document.body.appendChild(getTestChart2());
document.body.appendChild(document.createElement("br"));
document.body.appendChild(getTestChart3());
document.body.appendChild(document.createElement("br"));
document.body.appendChild(getTestChart4());
document.body.appendChild(document.createElement("br"));
document.body.appendChild(getTestChart5());
document.body.appendChild(document.createElement("br"));
