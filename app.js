let map;
let markers = [];

function limparMapa() {
  markers.forEach(m => m.setMap(null));
  markers = [];
}

async function buscar() {
  const limite = Math.min(parseInt(limiteInput.value || 10), 30);

  const dados = {
    estado: estado.value,
    cidade: cidade.value,
    mercado: mercado.value,
    produto: produto.value,
    limite: limite
  };

  resultado.innerHTML = "Buscando...";

  const res = await fetch("http://localhost:8080/api/pesquisa", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados)
  });

  const lista = await res.json();
  let html = "";

  const fallback = { lat: -25.4284, lng: -49.2733 };
  const center = lista[0]?.location || fallback;

  map = new google.maps.Map(mapDiv, { zoom: 12, center });
  limparMapa();

  lista.forEach(e => {
    if (!e.telefone || e.telefone === "N/A") return;

    html += `<div class="empresa"><strong>${e.nome}</strong>${e.endereco}<br>📞 ${e.telefone}</div>`;

    if (e.location) {
      markers.push(new google.maps.Marker({ position: e.location, map }));
    }
  });

  resultado.innerHTML = html || "Nenhum resultado válido.";
}
