document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const sidebar = document.querySelector('.sidebar');
  if (toggle && sidebar) {
    toggle.addEventListener('click', () => sidebar.classList.toggle('open'));
    document.querySelectorAll('.primary-nav a').forEach(a =>
      a.addEventListener('click', () => sidebar.classList.remove('open'))
    );
  }

  // Relationship diagram hover highlighting (relationships.html only)
  const diagram = document.querySelector('.er-diagram');
  if (diagram) {
    const nodes = diagram.querySelectorAll('[data-entity]');
    const edges = diagram.querySelectorAll('[data-edge]');
    nodes.forEach(node => {
      node.addEventListener('mouseenter', () => {
        const id = node.getAttribute('data-entity');
        edges.forEach(edge => {
          const pair = edge.getAttribute('data-edge').split(',');
          edge.style.opacity = pair.includes(id) ? '1' : '0.15';
          edge.style.strokeWidth = pair.includes(id) ? '2' : '1';
        });
        nodes.forEach(n => {
          n.style.opacity = (n === node || edgeConnects(edges, id, n.getAttribute('data-entity'))) ? '1' : '0.4';
        });
      });
      node.addEventListener('mouseleave', () => {
        edges.forEach(edge => { edge.style.opacity = '0.55'; edge.style.strokeWidth = '1.2'; });
        nodes.forEach(n => { n.style.opacity = '1'; });
      });
    });
  }

  function edgeConnects(edges, a, b) {
    for (const edge of edges) {
      const pair = edge.getAttribute('data-edge').split(',');
      if (pair.includes(a) && pair.includes(b)) return true;
    }
    return false;
  }
});
