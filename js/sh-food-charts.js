(function () {
  function fmt(n, d) {
    if (n === null || n === undefined) return '—';
    return Number(n).toLocaleString('zh-CN', d ? { minimumFractionDigits: d, maximumFractionDigits: d } : {});
  }

  fetch('/data/sh_food_summary.json')
    .then(function (r) { return r.json(); })
    .then(function (d) {
      var o = d.overall;
      var kpi = document.getElementById('sh-kpis');
      if (kpi) {
        var cards = [
          ['样本点位', fmt(o.validRecords) + ' 条'],
          ['累计点评', fmt(o.totalReviews) + ' 次'],
          ['点评中位数', fmt(o.medianReviews) + ' 条'],
          ['正消费中位数', o.medianSpendPositive + ' 元'],
          ['正消费均值', o.avgSpendPositive.toFixed(2) + ' 元'],
          ['简单综合均分', o.avgComposite.toFixed(3) + ' 分']
        ];
        kpi.innerHTML = cards.map(function (c) {
          return '<div style="background:#fff;border-radius:10px;padding:18px 16px;box-shadow:0 2px 10px rgba(0,0,0,.06);text-align:center;">' +
            '<div style="font-size:13px;color:#777;margin-bottom:8px;">' + c[0] + '</div>' +
            '<div style="font-size:22px;font-weight:700;color:#2f6fed;">' + c[1] + '</div></div>';
        }).join('');
      }

      function catRows(rows) {
        return rows.map(function (r) {
          return '<tr><td>' + r[0] + '</td><td>' + fmt(r[1]) + '</td><td>' + r[2] + '%</td><td>' +
            fmt(r[3]) + '</td><td>' + r[7] + '</td><td>' + fmt(r[11], 2) + '</td><td>' + fmt(r[12], 2) + '</td></tr>';
        }).join('');
      }
      window.shCatRender = function () {
        var kw = (document.getElementById('sh-cat-filter').value || '').trim();
        var rows = d.categories.filter(function (r) { return !kw || r[0].indexOf(kw) >= 0; });
        document.querySelector('#sh-cat-table tbody').innerHTML = catRows(rows);
      };
      window.shCatRender();

      if (typeof echarts === 'undefined') return;
      var charts = [];
      function make(id, option) {
        var el = document.getElementById(id);
        if (!el) return;
        var c = echarts.init(el);
        c.setOption(option);
        charts.push(c);
      }
      window.addEventListener('resize', function () {
        charts.forEach(function (c) { c.resize(); });
      });

      var cats = d.categories.slice(0, 12).reverse();
      make('sh-cat-chart', {
        tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
        legend: { data: ['样本数量', '总点评数（万）'] },
        grid: { left: 70, right: 60, top: 50, bottom: 30 },
        xAxis: { type: 'value' },
        yAxis: { type: 'category', data: cats.map(function (r) { return r[0]; }) },
        series: [
          { name: '样本数量', type: 'bar', itemStyle: { color: '#5470c6' }, data: cats.map(function (r) { return r[1]; }) },
          { name: '总点评数（万）', type: 'line', xAxisIndex: 0, yAxisIndex: 0, itemStyle: { color: '#ee6666' }, data: cats.map(function (r) { return (r[3] / 10000).toFixed(1); }) }
        ]
      });

      var ds = d.districts.slice(0, 15).reverse();
      make('sh-district-chart', {
        tooltip: { trigger: 'axis' },
        legend: { data: ['正消费均值（元）', '正消费中位数（元）'] },
        grid: { left: 75, right: 30, top: 50, bottom: 30 },
        xAxis: { type: 'value', name: '元' },
        yAxis: { type: 'category', data: ds.map(function (r) { return r[0]; }) },
        series: [
          { name: '正消费均值（元）', type: 'bar', itemStyle: { color: '#73c0de' }, data: ds.map(function (r) { return r[11] === null ? 0 : r[11]; }) },
          { name: '正消费中位数（元）', type: 'bar', itemStyle: { color: '#3ba272' }, data: ds.map(function (r) { return r[12] === null ? 0 : r[12]; }) }
        ]
      });

      var pb = d.priceBands;
      make('sh-price-chart', {
        tooltip: { trigger: 'axis' },
        legend: { data: ['综合均分', '样本占比（%）'] },
        grid: { left: 50, right: 50, top: 50, bottom: 50 },
        xAxis: { type: 'category', data: pb.map(function (x) { return x.band; }), axisLabel: { interval: 0, rotate: 20 } },
        yAxis: [
          { type: 'value', min: 6.5, max: 9, name: '均分' },
          { type: 'value', max: 50, name: '占比 %' }
        ],
        series: [
          { name: '综合均分', type: 'line', smooth: true, itemStyle: { color: '#5470c6' }, data: pb.map(function (x) { return x.avgComposite; }) },
          { name: '样本占比（%）', type: 'bar', yAxisIndex: 1, itemStyle: { color: '#91cc75' }, data: pb.map(function (x) { return x.sharePct; }) }
        ]
      });
    })
    .catch(function (e) {
      var el = document.getElementById('sh-data-status');
      if (el) el.textContent = '图表数据加载失败：' + e.message;
    });
})();
