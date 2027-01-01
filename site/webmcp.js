/* Généré par build.mjs (src/agents.mjs) — ne pas modifier à la main.
   Outils WebMCP : enregistrés au chargement si le navigateur prend en charge l'API ; exécutés par /mcp. */
(()=>{
  // Chrome a déplacé l'API de navigator vers document : les deux emplacements sont pris en charge.
  const contexts=new Set([document.modelContext,navigator.modelContext].filter(c=>typeof c?.registerTool==='function'));
  if(!contexts.size)return;
  const tools=[{"name":"get_company_info","title":"Identité et coordonnées","description":"Identité légale, coordonnées, zone d’intervention et engagements publiés de GROUPE ATC (ex-ANELEC).","inputSchema":{"type":"object","properties":{},"additionalProperties":false},"annotations":{"readOnlyHint":true,"destructiveHint":false,"idempotentHint":true,"openWorldHint":false}},{"name":"list_services","title":"Prestations","description":"Liste les métiers et prestations de GROUPE ATC ainsi que les formules de maintenance proposées.","inputSchema":{"type":"object","properties":{},"additionalProperties":false},"annotations":{"readOnlyHint":true,"destructiveHint":false,"idempotentHint":true,"openWorldHint":false}},{"name":"check_service_area","title":"Zone d’intervention","description":"Indique si un code postal français se trouve dans la zone d’intervention (Île-de-France).","inputSchema":{"type":"object","properties":{"code_postal":{"type":"string","pattern":"^[0-9]{5}$","description":"Code postal à 5 chiffres, ex. 94000"}},"required":["code_postal"],"additionalProperties":false},"annotations":{"readOnlyHint":true,"destructiveHint":false,"idempotentHint":true,"openWorldHint":false}},{"name":"prepare_quote_link","title":"Préparer une demande de devis","description":"Construit un lien vers le formulaire de devis prérempli. N’envoie rien : la personne complète ses coordonnées et envoie la demande elle-même.","inputSchema":{"type":"object","properties":{"besoin":{"type":"string","enum":["Dépannage","Travaux","Maintenance","Partenariat"],"description":"Nature du besoin"},"metier":{"type":"string","enum":["Plomberie","Électricité","Serrurerie","Rénovation intérieure","Maçonnerie","Menuiserie","Plusieurs métiers"],"description":"Métier concerné"},"profil":{"type":"string","enum":["Professionnel","Particulier"],"description":"Type de client"},"formule":{"type":"string","enum":["Essentiel","Suivi","Continuité"],"description":"Formule de maintenance à étudier (implique besoin = Maintenance)"},"urgent":{"type":"boolean","description":"Intervention urgente"}},"required":["besoin"],"additionalProperties":false},"annotations":{"readOnlyHint":true,"destructiveHint":false,"idempotentHint":true,"openWorldHint":false}}];
  const call=async(name,args)=>{
    const r=await fetch('/mcp',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json, text/event-stream'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/call',params:{name,arguments:args||{}}})});
    const j=await r.json();
    if(j.error)throw new Error(j.error.message);
    return j.result;
  };
  for(const context of contexts)for(const tool of tools){
    // Un doublon (même registre sous deux noms) est refusé par le navigateur : sans conséquence.
    try{Promise.resolve(context.registerTool({...tool,execute:args=>call(tool.name,args)})).catch(()=>{})}catch{}
  }
})();
