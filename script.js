// ==============================================
// INITIALISATION GÉNÉRALE
// ==============================================
lucide.createIcons(); // Initialisation des icônes
let UserConnecté = null;
let TemplateChoisi = 'modern';
let photo = null;

// ==============================================
// GESTION DE LA CONNEXION
// ==============================================
if($('#loginForm').length){
    $('#loginForm').submit(function(e){
        e.preventDefault();
        const email = $(this).find('input[type="email"]').val();
        UserConnecté = { email, name: email.split('@')[0] };

        $('#auth-section').fadeOut(400, function(){
            $('#display-user').text(UserConnecté.name);
            $('#user-nav').removeClass('hidden');
            if($('#template-section').length) $('#template-section').fadeIn();
        });
    });
}

// ==============================================
// DÉCONNEXION
// ==============================================
function logout() {
    location.reload();
}

// ==============================================
// GESTION DE LA PHOTO
// ==============================================
if($('#imageInput').length){
    $('#imageInput').on('change', function(e){
        const file = e.target.files[0];
        if(file){
            const reader = new FileReader();
            reader.onload = function(ev){
                photo = ev.target.result;
                $('#photo-preview, #preview-photo').html(`<img src="${photo}" class="w-full h-full object-cover rounded-full">`);
            };
            reader.readAsDataURL(file);
        }
    });
}

// ==============================================
// LANCER L’ÉDITEUR AVEC TEMPLATE CHOISI
// ==============================================
function startEditor(template){
    if($('#cv-preview-container').length === 0) return;

    TemplateChoisi = template;
    applyTemplateStyle(template);

    $('#template-section').fadeOut(400, function(){
        $('#editor-section').fadeIn();
        updatePreview();
    });
}

// ==============================================
// APPLICATION DU STYLE SELON TEMPLATE
// ==============================================
function applyTemplateStyle(template){
    const container = $('#cv-preview-container');
    if(container.length === 0) return;

    container.removeClass('template-modern template-minimal template-creative');

    if(template === 'modern') container.addClass('template-modern');
    if(template === 'minimal') container.addClass('template-minimal');
    if(template === 'creative') container.addClass('template-creative');
}

// ==============================================
// AJOUT D’EXPÉRIENCE, COMPÉTENCE, LANGUE, INTÉRÊT
// ==============================================
if($('#add-exp').length){
    $('#add-exp').click(function(){
        const expHTML = `
        <div class="p-4 bg-slate-50 rounded-xl space-y-2 relative">
            <input type="text" placeholder="Entreprise" class="in-exp-company cv-input w-full bg-transparent font-bold outline-none">
            <input type="text" placeholder="Période (ex: 2021 - Présent)" class="in-exp-date cv-input w-full bg-transparent text-sm outline-none">
            <textarea placeholder="Description des missions..." class="in-exp-desc cv-input w-full bg-transparent text-sm outline-none"></textarea>
            <button type="button" class="remove-exp absolute top-2 right-2 text-red-500 text-xs hover:underline">Supprimer</button>
        </div>`;
        $('#experience-list').append(expHTML);
    });
}

if($('#add-skill').length){
    $('#add-skill').click(() => $('#skill-list').append(`<input type="text" placeholder="Compétence" class="cv-input w-full p-3 bg-slate-50 border-none rounded-lg outline-none">`));
}
if($('#add-lang').length){
    $('#add-lang').click(() => $('#lang-list').append(`<input type="text" placeholder="Langue" class="cv-input w-full p-3 bg-slate-50 border-none rounded-lg outline-none">`));
}
if($('#add-interest').length){
    $('#add-interest').click(() => $('#interest-list').append(`<input type="text" placeholder="Ex: Football, Lecture..." class="cv-input w-full p-3 bg-slate-50 border-none rounded-lg outline-none">`));
}

// ==============================================
// SUPPRESSION D’EXPÉRIENCE
// ==============================================
$(document).on('click', '.remove-exp', function(){
    $(this).parent().remove();
    updatePreview();
});

// ==============================================
// MISE À JOUR DU PREVIEW
// ==============================================
function updatePreview(){
    const container = $('#cv-preview-container');
    if(container.length === 0) return;

    // --- Infos personnelles ---
    $('#preview-name').text($('#in-name').val() || 'Nom Complet');
    $('#preview-title').text($('#in-title').val() || 'Poste Visé');
    $('#preview-bio').text($('#in-bio').val() || 'À propos de vous...');
    $('#preview-email').text($('#in-email').val() || 'exemple@mail.com');
    $('#preview-phone').text($('#in-phone').val() || '+228 90 00 00 00');
    $('#preview-location').text($('#in-location').val() || 'Ville, Pays');
    $('#preview-linkedin').text($('#in-linkedin').val() || 'linkedin.com/in/exemple');

    // --- Photo ---
    if(photo) $('#preview-photo').html(`<img src="${photo}" class="w-full h-full object-cover rounded-full">`);

    // --- Expériences ---
    let expHTML = '';
    $('#experience-list > div').each(function(){
        const company = $(this).find('.in-exp-company').val().trim();
        const date = $(this).find('.in-exp-date').val().trim();
        const desc = $(this).find('.in-exp-desc').val().trim();
        if(company || date || desc){
            expHTML += `<div class="mb-2">
                <p class="font-bold text-slate-800">${company} <span class="text-slate-500 text-sm">(${date})</span></p>
                <p class="text-slate-600 text-sm">${desc}</p>
            </div>`;
        }
    });
    $('#preview-experience').html(expHTML || '<p class="text-sm text-slate-500">Aucune expérience ajoutée</p>');

    // --- Compétences ---
    let skills = [];
    $('#skill-list input').each(function(){ const val = $(this).val().trim(); if(val) skills.push(val); });
    $('#preview-skills').html(skills.map(s => `<li class="bg-indigo-100 text-indigo-700 px-2 py-1 rounded inline-block mr-2 mb-2">${s}</li>`).join(''));

    // --- Langues ---
    let langs = [];
    $('#lang-list input').each(function(){ const val = $(this).val().trim(); if(val) langs.push(val); });
    $('#preview-langs').html(langs.map(l => `<li class="bg-indigo-100 text-indigo-700 px-2 py-1 rounded inline-block mr-2 mb-2">${l}</li>`).join(''));

    // --- Centres d’intérêt ---
    let interests = [];
    $('#interest-list input').each(function(){ const val = $(this).val().trim(); if(val) interests.push(val); });
    $('#preview-interests').html(interests.map(i => `<li class="bg-indigo-100 text-indigo-700 px-2 py-1 rounded inline-block mr-2 mb-2">${i}</li>`).join(''));

    // --- Couleurs personnalisées ---
    const headerColor = $('#color-header').val() || '#4f46e5';
    const titleColor  = $('#color-title').val() || '#4f46e5';
    const textColor   = $('#color-text').val() || '#1e293b';

    container.css('--color-header', headerColor);
    container.css('--color-title', titleColor);
    container.css('--color-text', textColor);

    $('#cv-preview-container h2, #cv-preview-container h3').css('color', titleColor);
    $('#cv-preview-container p, #cv-preview-container li, #cv-preview-container span').css('color', textColor);

    if(TemplateChoisi === 'creative') $('#cv-header').css('background-color', headerColor);
    else if(TemplateChoisi === 'modern') $('#cv-left').css('background-color', headerColor);

    // --- Rafraîchir icônes ---
    lucide.createIcons();
}

// ==============================================
// MISE À JOUR EN TEMPS RÉEL
// ==============================================
$(document).on('input', '.cv-input, #color-header, #color-title, #color-text', updatePreview);

// ==============================================
// INITIALISATION AU DÉMARRAGE
// ==============================================
if($('#cv-preview-container').length) updatePreview();