let horarioSelecionado;

const nome = document.querySelector("#nome");
const data = document.querySelector("#data");
const horariosDisponiveis = document.querySelector("#lista-horarios");
const listaAgendamentos = document.querySelector("#lista-agendamentos");

const agendamentos = [];

function atualizarHorarios() {
  const botoes = horariosDisponiveis.querySelectorAll("button");

  botoes.forEach(function (botao) {
    const agendamentoExistente = agendamentos.some(function (agendamentoSalvo) {
      return (
        agendamentoSalvo.data === data.value &&
        agendamentoSalvo.horario === botao.textContent
      );
    });

    if (agendamentoExistente) {
      botao.disabled = true;
    } else {
      botao.disabled = false;
    }
  });
}

for (let hora = 8; hora <= 17; hora++) {
  const button = document.createElement("button");

  let horarioFormatado;

  if (hora < 10) {
    horarioFormatado = `0${hora}:00`;
  } else {
    horarioFormatado = `${hora}:00`;
  }

  button.textContent = horarioFormatado;

  button.addEventListener("click", function () {
    horarioSelecionado = button.textContent;

    if (nome.value.trim() === "") {
      alert("Digite o nome");
      return;
    }

    if (data.value === "") {
      alert("Escolha uma data");
      return;
    }

    const agendamentoExistente = agendamentos.some(function (agendamentoSalvo) {
      return (
        agendamentoSalvo.data === data.value &&
        agendamentoSalvo.horario === horarioSelecionado
      );
    });

    if (agendamentoExistente) {
      alert("Horario indisponivel");
      return;
    }

    const agendamento = {
      nome: nome.value,
      data: data.value,
      horario: horarioSelecionado
    };

    agendamentos.push(agendamento);

    const lista = document.createElement("li");
    lista.textContent = `Cliente: ${agendamento.nome} | Data: ${agendamento.data} | Horario: ${agendamento.horario}`;

    listaAgendamentos.appendChild(lista);

    atualizarHorarios();
  });

  horariosDisponiveis.appendChild(button);
}

data.addEventListener("change", function () {
  atualizarHorarios();
});
