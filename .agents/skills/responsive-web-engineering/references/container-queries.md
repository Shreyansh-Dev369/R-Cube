# CSS Container Queries Runbook

## Pattern: Responsive Media Card
```html
<div class="card-wrapper">
  <article class="feature-card">
    <div class="thumb"></div>
    <div class="copy">
      <h3>Title</h3>
      <p>Description</p>
    </div>
  </article>
</div>

<style>
.card-wrapper {
  container-type: inline-size;
  container-name: card;
}
.feature-card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
@container card (min-width: 450px) {
  .feature-card {
    flex-direction: row;
    align-items: center;
  }
}
</style>
```