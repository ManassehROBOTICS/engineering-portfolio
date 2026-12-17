(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var formulas = [
    ["Electrical circuits","Ohm's law","V = I × R","Voltage = current × resistance. Use amperes and ohms to obtain volts.","V I R"],
    ["Electrical circuits","Current from charge","I = Q / t","Current is charge transferred per unit time.","I Q t"],
    ["Electrical circuits","Resistance from resistivity","R = ρL / A","For a uniform conductor: resistivity × length ÷ cross-sectional area.","R ρ L A"],
    ["Electrical circuits","Series resistance","Rₜ = R₁ + R₂ + … + Rₙ","Add all resistances connected in series.","series resistor"],
    ["Electrical circuits","Parallel resistance","1/Rₜ = 1/R₁ + 1/R₂ + …","For two resistors, Rₜ = (R₁R₂)/(R₁ + R₂).", "parallel resistor"],
    ["Electrical circuits","Voltage divider","Vout = Vin × R₂/(R₁ + R₂)","For two series resistors, measure output across R₂.","voltage divider"],
    ["Electrical circuits","Kirchhoff's current law","ΣI(in) = ΣI(out)","Total current entering a node equals total current leaving it.","KCL node"],
    ["Electrical circuits","Kirchhoff's voltage law","ΣV = 0","The algebraic sum of voltages around a closed loop is zero.","KVL loop"],
    ["Power and energy","DC electrical power","P = V × I","Electrical power in a DC circuit.","power watt"],
    ["Power and energy","Power using resistance","P = I²R = V²/R","Equivalent DC/resistive-load power relationships.","power resistor"],
    ["Power and energy","Electrical energy","E = P × t","Energy equals power multiplied by time. Use consistent units.","energy joule kWh"],
    ["Power and energy","Efficiency","η = (Pout / Pin) × 100%","Output power divided by input power, expressed as a percentage.","efficiency"],
    ["AC theory","Frequency and period","f = 1/T  ;  T = 1/f","Frequency is cycles per second; period is seconds per cycle.","frequency period"],
    ["AC theory","Angular frequency","ω = 2πf","Angular frequency in radians per second.","angular frequency"],
    ["AC theory","RMS value of a sine wave","Vrms = Vpeak/√2","For a pure sinusoidal waveform only; likewise Irms = Ipeak/√2.","RMS peak sine"],
    ["AC theory","Inductive reactance","XL = 2πfL","Inductor opposition to sinusoidal AC, in ohms.","inductor reactance"],
    ["AC theory","Capacitive reactance","XC = 1/(2πfC)","Capacitor opposition to sinusoidal AC, in ohms.","capacitor reactance"],
    ["AC theory","Series R-L impedance","Z = √(R² + XL²)","Magnitude for an ideal series R-L circuit.","impedance RL"],
    ["AC theory","Series R-C impedance","Z = √(R² + XC²)","Magnitude for an ideal series R-C circuit.","impedance RC"],
    ["AC theory","Power factor","pf = cos φ = P/S","For sinusoidal AC: real power divided by apparent power.","power factor"],
    ["AC theory","Single-phase real power","P = V I cos φ","Use RMS voltage and current for sinusoidal single-phase AC.","single phase power"],
    ["AC theory","Apparent power","S = V I","Single-phase apparent power in volt-amperes.","apparent power VA"],
    ["AC theory","Reactive power","Q = V I sin φ","Single-phase reactive power in volt-amperes reactive.","reactive power VAR"],
    ["Three-phase systems","Three-phase real power","P = √3 VL IL cos φ","Balanced three-phase system using line voltage and line current.","three phase power"],
    ["Three-phase systems","Three-phase apparent power","S = √3 VL IL","Balanced three-phase apparent power.","three phase VA"],
    ["Three-phase systems","Star connection","VL = √3 Vph ; IL = Iph","Line/phase relationships for a balanced star (wye) system.","star wye"],
    ["Three-phase systems","Delta connection","VL = Vph ; IL = √3 Iph","Line/phase relationships for a balanced delta system.","delta"],
    ["Transformers","Ideal transformer voltage ratio","Vp/Vs = Np/Ns","Primary-to-secondary voltage ratio equals turns ratio for an ideal transformer.","transformer turns voltage"],
    ["Transformers","Ideal transformer current ratio","Ip/Is = Ns/Np","Current ratio is inverse of turns ratio for an ideal transformer.","transformer current"],
    ["Transformers","Transformer efficiency","η = (Pout/Pin) × 100%","Actual transformer efficiency compares output and input power.","transformer efficiency"],
    ["Motors and machines","Synchronous speed","Ns = 120f/P","Speed in revolutions per minute; P is number of poles.","motor synchronous speed"],
    ["Motors and machines","Slip","s = (Ns − Nr)/Ns × 100%","Induction motor slip as a percentage; Nr is rotor speed.","motor slip"],
    ["Motors and machines","Mechanical power","P = 2πNT/60","N in rpm and torque T in newton-metres gives watts.","motor torque power"],
    ["Capacitance and inductance","Capacitor charge","Q = C × V","Charge stored by a capacitor.","capacitor charge"],
    ["Capacitance and inductance","Capacitor stored energy","E = ½CV²","Energy stored in an ideal capacitor.","capacitor energy"],
    ["Capacitance and inductance","Inductor stored energy","E = ½LI²","Energy stored in an ideal inductor.","inductor energy"],
    ["Magnetism","Magnetic flux density","B = Φ/A","For uniform flux perpendicular to area.","magnetic flux density"],
    ["Magnetism","Magnetic force on a conductor","F = BIL sin θ","Force on a straight current-carrying conductor in a magnetic field.","magnetic force"],
    ["Magnetism","Faraday's law","e = −N(dΦ/dt)","Induced emf is proportional to the rate of change of flux linkage.","Faraday induction emf"],
    ["Electronics","Diode current (Shockley model)","I = IS(e^(Vd/(nVT)) − 1)","Idealised diode equation; practical models need device parameters.","diode equation"],
    ["Electronics","BJT current gain","β = IC/IB","Common-emitter DC current gain in the active region.","transistor BJT gain"],
    ["Electronics","Inverting op-amp gain","Av = −Rf/Rin","Ideal inverting amplifier voltage gain.","op amp amplifier"],
    ["Electronics","Non-inverting op-amp gain","Av = 1 + Rf/Rg","Ideal non-inverting amplifier voltage gain.","op amp gain"],
    ["Engineering mathematics","Pythagoras' theorem","c = √(a² + b²)","For a right-angled triangle, c is the hypotenuse.","math triangle"],
    ["Engineering mathematics","Percentage error","% error = |measured − true|/|true| × 100%","Absolute difference divided by the accepted true value.","error percentage"],
    ["Engineering mathematics","Torque","τ = F × r","For perpendicular force; more generally τ = rF sin θ.","torque"],
    ["Engineering mathematics","Work done","W = F × d","For constant force parallel to displacement.","work force distance"],
    ["Engineering mathematics","Density","ρ = m/V","Mass per unit volume.","density mass volume"]
  ];
  var categories = Array.from(new Set(formulas.map(function (f) { return f[0]; })));
  categories.forEach(function (c) { var o = document.createElement("option"); o.value = c; o.textContent = c; $("formulaCategory").appendChild(o); });
  function renderFormulas() {
    var q = $("formulaSearch").value.trim().toLowerCase(), cat = $("formulaCategory").value;
    var list = formulas.filter(function (f) { return (cat === "all" || f[0] === cat) && (!q || f.join(" ").toLowerCase().includes(q)); });
    $("formulaCount").textContent = list.length + " formula" + (list.length === 1 ? "" : "s") + " shown";
    $("formulaList").innerHTML = list.length ? list.map(function (f) {
      return '<article class="formula-card"><p class="formula-category">' + f[0] + '</p><h3>' + f[1] + '</h3><p class="formula-equation">' + f[2] + '</p><p>' + f[3] + '</p></article>';
    }).join("") : '<p class="empty">No matching formulae. Try another search or subject.</p>';
  }
  $("formulaSearch").addEventListener("input", renderFormulas);
  $("formulaCategory").addEventListener("change", renderFormulas);
  renderFormulas();

  var configs = {
    ohms:{desc:"Enter any two known values. The calculator finds the third using V = I × R.",fields:[["a","Voltage (V)","number","12"],["b","Resistance (Ω)","number","4"],["solve","Find","select",["current","voltage","resistance"]]],calc:function(v){var a=v.a,b=v.b;if(v.solve==="current")return ["Current",a/b,"A","I = V / R",a+" / "+b];if(v.solve==="voltage")return ["Voltage",a*b,"V","V = I × R",a+" × "+b];return ["Resistance",a/b,"Ω","R = V / I",a+" / "+b];}},
    dcPower:{desc:"Calculate DC power from voltage and current.",fields:[["v","Voltage (V)","number","12"],["i","Current (A)","number","2"]],calc:function(v){return ["Power",v.v*v.i,"W","P = V × I",v.v+" × "+v.i];}},
    singlePhase:{desc:"Balanced sinusoidal single-phase real power. Enter RMS voltage/current and power factor (0 to 1).",fields:[["v","RMS voltage (V)","number","230"],["i","RMS current (A)","number","5"],["pf","Power factor (0–1)","number","0.8"]],calc:function(v){return ["Real power",v.v*v.i*v.pf,"W","P = V × I × pf",v.v+" × "+v.i+" × "+v.pf];}},
    threePhase:{desc:"Balanced three-phase real power using line-to-line voltage and line current.",fields:[["v","Line voltage (V)","number","400"],["i","Line current (A)","number","10"],["pf","Power factor (0–1)","number","0.85"]],calc:function(v){return ["Real power",Math.sqrt(3)*v.v*v.i*v.pf,"W","P = √3 × VL × IL × pf","√3 × "+v.v+" × "+v.i+" × "+v.pf];}},
    series:{desc:"Add the resistance values of series-connected resistors.",fields:[["r1","Resistance 1 (Ω)","number","100"],["r2","Resistance 2 (Ω)","number","220"],["r3","Resistance 3 (Ω, optional)","number","0"]],calc:function(v){return ["Total resistance",v.r1+v.r2+v.r3,"Ω","RT = R1 + R2 + R3",v.r1+" + "+v.r2+" + "+v.r3];}},
    parallel:{desc:"Equivalent resistance of two resistors connected in parallel.",fields:[["r1","Resistance 1 (Ω)","number","100"],["r2","Resistance 2 (Ω)","number","200"]],calc:function(v){return ["Equivalent resistance",(v.r1*v.r2)/(v.r1+v.r2),"Ω","RT = (R1 × R2)/(R1 + R2)","("+v.r1+" × "+v.r2+") / ("+v.r1+" + "+v.r2+")"];}},
    capacitive:{desc:"Calculate capacitive reactance. Enter capacitance in farads and frequency in hertz.",fields:[["f","Frequency (Hz)","number","50"],["c","Capacitance (F)","number","0.0001"]],calc:function(v){return ["Capacitive reactance",1/(2*Math.PI*v.f*v.c),"Ω","XC = 1/(2πfC)","1/(2π × "+v.f+" × "+v.c+")"];}},
    inductive:{desc:"Calculate inductive reactance. Enter inductance in henries and frequency in hertz.",fields:[["f","Frequency (Hz)","number","50"],["l","Inductance (H)","number","0.1"]],calc:function(v){return ["Inductive reactance",2*Math.PI*v.f*v.l,"Ω","XL = 2πfL","2π × "+v.f+" × "+v.l];}},
    frequency:{desc:"Convert between frequency and period by selecting the quantity to find.",fields:[["x","Known value","number","50"],["solve","Find","select",["period","frequency"]]],calc:function(v){return v.solve==="period"?["Period",1/v.x,"s","T = 1/f","1 / "+v.x]:["Frequency",1/v.x,"Hz","f = 1/T","1 / "+v.x];}},
    transformer:{desc:"Ideal transformer voltage ratio. Enter primary voltage and primary/secondary turns.",fields:[["vp","Primary voltage (V)","number","230"],["np","Primary turns", "number","500"],["ns","Secondary turns","number","100"]],calc:function(v){return ["Secondary voltage",v.vp*v.ns/v.np,"V","Vs = Vp × Ns/Np",v.vp+" × "+v.ns+" / "+v.np];}},
    motorSpeed:{desc:"Calculate synchronous speed. P is the total number of stator poles (2, 4, 6, ...).",fields:[["f","Supply frequency (Hz)","number","50"],["p","Number of poles","number","4"]],calc:function(v){return ["Synchronous speed",120*v.f/v.p,"rpm","Ns = 120f/P","120 × "+v.f+" / "+v.p];}},
    efficiency:{desc:"Calculate efficiency from useful output power and input power.",fields:[["out","Output power (W)","number","80"],["in","Input power (W)","number","100"]],calc:function(v){return ["Efficiency",100*v.out/v.in,"%","η = (Pout/Pin) × 100%","("+v.out+" / "+v.in+") × 100%"];}},
    energy:{desc:"Calculate energy from power and operating time. Enter power in watts and time in hours; result is Wh.",fields:[["p","Power (W)","number","100"],["t","Time (hours)","number","5"]],calc:function(v){return ["Energy",v.p*v.t,"Wh","E = P × t",v.p+" × "+v.t];}},
    voltageDivider:{desc:"Calculate output voltage across the second resistor in a two-resistor series divider.",fields:[["vin","Input voltage (V)","number","12"],["r1","Upper resistor R1 (Ω)","number","1000"],["r2","Lower resistor R2 (Ω)","number","1000"]],calc:function(v){return ["Output voltage",v.vin*v.r2/(v.r1+v.r2),"V","Vout = Vin × R2/(R1 + R2)",v.vin+" × "+v.r2+" / ("+v.r1+" + "+v.r2+")"];}}
  };
  function renderCalc() {
    var c = configs[$("calcType").value]; $("calcDescription").textContent = c.desc; $("calcResult").hidden = true;
    $("calcFields").innerHTML = c.fields.map(function(f){
      if(f[2]==="select") return '<label>'+f[1]+'<select name="'+f[0]+'">'+f[3].map(function(o){return '<option value="'+o+'">'+o.charAt(0).toUpperCase()+o.slice(1)+'</option>';}).join('')+'</select></label>';
      return '<label>'+f[1]+'<input name="'+f[0]+'" type="number" step="any" value="'+f[3]+'" required></label>';
    }).join("");
  }
  $("calcType").addEventListener("change",renderCalc); renderCalc();
  $("calcFields").addEventListener("change",function(e){
    if(e.target.name!=="solve" || $("calcType").value!=="ohms") return;
    var labels={current:["Voltage (V)","Resistance (Ω)"],voltage:["Current (A)","Resistance (Ω)"],resistance:["Voltage (V)","Current (A)"]}[e.target.value];
    var inputs=$("calcFields").querySelectorAll('input[name="a"],input[name="b"]');
    if(inputs[0]&&inputs[1]) { inputs[0].parentElement.firstChild.textContent=labels[0]; inputs[1].parentElement.firstChild.textContent=labels[1]; }
  });
  $("engineeringCalc").addEventListener("submit",function(e){
    e.preventDefault(); var cfg=configs[$("calcType").value], vals={}, fd=new FormData(e.currentTarget);
    cfg.fields.forEach(function(f){if(f[2]==="select") vals[f[0]]=fd.get(f[0]);else vals[f[0]]=Number(fd.get(f[0]));});
    var numeric=cfg.fields.filter(function(f){return f[2]!=="select";});
    if(numeric.some(function(f){return !Number.isFinite(vals[f[0]]) || vals[f[0]]<0;}) || numeric.some(function(f){return vals[f[0]]===0 && !["r3","pf","out"].includes(f[0]);})) { alert("Please enter valid positive values. Optional third series resistance may be zero."); return; }
    if((vals.pf!==undefined && vals.pf>1) || (vals.out!==undefined && vals.in>0 && vals.out>vals.in)) { alert("Check the values: power factor must be 0–1 and output power should not exceed input power."); return; }
    if((vals.np!==undefined && vals.np===0) || (vals.p!==undefined && vals.p===0) || (vals.r1!==undefined && vals.r1+ (vals.r2||0)===0)) { alert("A divisor cannot be zero."); return; }
    var result; try{result=cfg.calc(vals);}catch(err){alert("Unable to calculate with those values.");return;}
    if(!Number.isFinite(result[1])) {alert("The result is outside the supported numeric range.");return;}
    $("calcResult").innerHTML='<p class="result-label">'+result[0]+'</p><p class="result-value">'+Number(result[1].toPrecision(7)).toLocaleString()+" "+result[2]+'</p><p><strong>Formula:</strong> '+result[3]+'</p><p><strong>Substitution:</strong> '+result[4]+'</p>';
    $("calcResult").hidden=false;
  });
})();
