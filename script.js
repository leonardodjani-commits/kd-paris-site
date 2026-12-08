document.getElementById("Customisation-btn").addEventListener("click", function() {
    reservar("Customisation");
});

document.getElementById("Install &amp; Custom-btn").addEventListener("click", function() {
    reservar("Install &amp; Custom");
});

document.getElementById("Installation-btn").addEventListener("click", function() {
    reservar("Installation");
});

document.getElementById("Ponytail-btn").addEventListener("click", function() {
    reservar("Ponytail");
});

function reservar(servico) {
    var selectServico = document.getElementById("service");
    selectServico.value = servico;
    
    document.getElementById("reservation").scrollIntoView({behavior: 'smooth'});
}

let selectedCustomisation = null;

function selectCustomisation(option) {
    selectedCustomisation = option;
    document.querySelectorAll('.customisation-options .option').forEach(opt => {
        opt.classList.remove('selected');
    });
    document.querySelector(`.customisation-options .option[onclick="selectCustomisation('${option}')"]`).classList.add('selected');
    document.getElementById('customisation-booking-btn').disabled = false;
}

document.getElementById('customisation-booking-btn').addEventListener('click', function() {
    if (selectedCustomisation) {
        document.getElementById('service').value = selectedCustomisation === 'lace' ? 'Customisation Lace 13x4 / 13x6' : 'Customisation Closure';
        closeModal('customisation-modal');
        document.getElementById('reservation').scrollIntoView({behavior: 'smooth'});
    }
});