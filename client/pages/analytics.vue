<script>
import { apiBase } from '~/utils/commentsApi'
import { getJson } from '~/utils/http'

const font = 'Segoe UI, sans-serif'

function chartLayout(title) {
  return {
    title: {
      text: title,
      font: { family: font, size: 18, color: '#111' },
      x: 0,
      xanchor: 'left',
    },
    font: { family: font, color: '#222' },
    showlegend: false,
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(0,0,0,0)',
    hoverlabel: {
      bgcolor: '#111',
      bordercolor: '#111',
      font: { family: font, size: 13, color: '#fff' },
    },
    margin: { t: 56, r: 36, b: 48, l: 16 },
  }
}

export default {
  name: 'AnalyticsPage',
  data() {
    return {
      summary: null,
      error: '',
      plotly: null,
    }
  },
  computed: {
    total() {
      return this.summary?.total || 0
    },
    withComments() {
      return this.summary?.withComments || 0
    },
    topTitle() {
      return this.summary?.top?.title || 'Пока нет'
    },
    topCount() {
      return this.summary?.top ? `${this.summary.top.count}` : '0'
    },
  },
  async mounted() {
    try {
      this.summary = await getJson(`${apiBase}/api/analytics/summary`)
      this.plotly = (await import('plotly.js-dist-min')).default
      await this.$nextTick()
      this.drawArticles()
      this.drawDays()
    } catch {
      this.error = 'Не удалось загрузить данные'
    }
  },
  beforeUnmount() {
    if (!this.plotly) {
      return
    }
    for (const ref of [this.$refs.articles, this.$refs.days]) {
      if (ref) {
        this.plotly.purge(ref)
      }
    }
  },
  methods: {
    drawArticles() {
      const items = this.summary?.items || []
      if (!this.plotly || !this.$refs.articles) {
        return
      }

      this.plotly.newPlot(
        this.$refs.articles,
        [
          {
            type: 'bar',
            orientation: 'h',
            y: items.map((item) => item.title),
            x: items.map((item) => item.count),
            text: items.map((item) => String(item.count)),
            textposition: 'outside',
            cliponaxis: false,
            marker: {
              color: items.map((item) => (item.count > 0 ? '#2f5d50' : '#d5d5d5')),
            },
            hovertemplate: '%{y}<br>%{x} комментариев<extra></extra>',
          },
        ],
        {
          ...chartLayout('По статьям'),
          xaxis: {
            title: { text: 'Комментарии' },
            rangemode: 'tozero',
            dtick: 1,
            gridcolor: '#ececec',
            zeroline: false,
          },
          yaxis: {
            automargin: true,
            categoryorder: 'total ascending',
          },
          margin: { t: 56, r: 40, b: 48, l: 16 },
        },
        { responsive: true, displayModeBar: false },
      )
    },
    drawDays() {
      const days = this.summary?.byDay || []
      if (!this.plotly || !this.$refs.days || !days.length) {
        return
      }

      this.plotly.newPlot(
        this.$refs.days,
        [
          {
            type: 'bar',
            x: days.map((day) => day.label),
            y: days.map((day) => day.count),
            marker: { color: '#2f5d50' },
            hovertemplate: '%{x}<br>%{y} комментариев<extra></extra>',
          },
        ],
        {
          ...chartLayout('По дням'),
          xaxis: { title: { text: 'День' } },
          yaxis: {
            title: { text: 'Комментарии' },
            rangemode: 'tozero',
            dtick: 1,
            gridcolor: '#ececec',
            zeroline: false,
          },
        },
        { responsive: true, displayModeBar: false },
      )
    },
  },
  head() {
    return {
      title: 'Аналитика — blog',
    }
  },
}
</script>

<template>
  <section class="analytics">
    <h1 class="title">Аналитика</h1>
    <p class="note">
      Здесь только комментарии, которые сохранены в базе. Числа считает сервер.
    </p>
    <p v-if="error" class="error">{{ error }}</p>
    <template v-else-if="summary">
      <ul class="stats">
        <li class="stat">
          <span class="value">{{ total }}</span>
          <span class="label">комментариев</span>
        </li>
        <li class="stat">
          <span class="value">{{ withComments }}</span>
          <span class="label">статей с откликом</span>
        </li>
        <li class="stat stat-wide">
          <span class="value">{{ topCount }}</span>
          <span class="label">больше всего: {{ topTitle }}</span>
        </li>
      </ul>
      <div ref="articles" class="chart" role="img" aria-label="Число комментариев по статьям"></div>
      <div
        v-show="summary.byDay.length"
        ref="days"
        class="chart chart-days"
        role="img"
        aria-label="Число комментариев по дням"
      ></div>
    </template>
  </section>
</template>

<style scoped>
.analytics {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.title {
  margin: 0;
  font-size: 32px;
  line-height: 1.2;
}

.note,
.error {
  margin: 0;
  max-width: 720px;
  font-size: 15px;
  line-height: 1.5;
}

.error {
  color: #8a1f1f;
}

.stats {
  display: grid;
  grid-template-columns: 160px 180px 1fr;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.stat {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px 18px;
  background: #fff;
  border-radius: 14px;
}

.value {
  font-size: 32px;
  font-weight: 700;
  line-height: 1;
}

.label {
  font-size: 14px;
  line-height: 1.35;
  color: #333;
}

.chart {
  width: 100%;
  min-height: 420px;
  background: #fff;
  border-radius: 14px;
}

.chart-days {
  min-height: 320px;
}

@media (max-width: 700px) {
  .stats {
    grid-template-columns: 1fr;
  }
}
</style>
