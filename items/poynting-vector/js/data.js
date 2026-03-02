/* ============================================================
   Poynting Vector & Energy Flow — Item Data
   Energy flow arrows on wave, energy density heatmap.
   S = E x H, u = (1/2)*eps*E^2 + (1/2)*mu*H^2
   ============================================================ */
window.EMZoo = window.EMZoo || {};
window.EMZoo.itemData = {
    config: {
        width: 800,
        height: 500,
        xDomain: [0, 10],
        yDomain: [-2, 2],
        accentColor: '#3fb950',
        xLabel: 'z (m)',
        yLabel: 'Amplitude',
        showAxes: true,
        showGrid: true
    },

    /* Wave parameters */
    E0: 1.0,
    omega: 2 * Math.PI,
    mu_r: 1.0,
    eps_r: 1.0,

    impedance: function () {
        return Math.sqrt(this.mu_r / this.eps_r);
    },

    phaseVelocity: function () {
        return 1.0 / Math.sqrt(this.mu_r * this.eps_r);
    },

    wavenumber: function () {
        return this.omega / this.phaseVelocity();
    },

    /* E-field (x-polarized, propagating in z) */
    electricField: function (z, t) {
        var k = this.wavenumber();
        return this.E0 * Math.sin(this.omega * t - k * z);
    },

    /* H-field (y-polarized) */
    magneticField: function (z, t) {
        return this.electricField(z, t) / this.impedance();
    },

    /* Poynting vector magnitude S = E * H (z-directed) */
    poyntingMagnitude: function (z, t) {
        var E = this.electricField(z, t);
        var H = this.magneticField(z, t);
        return E * H;
    },

    /* Time-averaged Poynting vector: <S> = E0^2 / (2*eta) */
    averagePoynting: function () {
        return (this.E0 * this.E0) / (2 * this.impedance());
    },

    /* Energy density: u = (1/2)*eps*E^2 + (1/2)*mu*H^2 */
    energyDensity: function (z, t) {
        var E = this.electricField(z, t);
        var H = this.magneticField(z, t);
        return 0.5 * this.eps_r * E * E + 0.5 * this.mu_r * H * H;
    },

    /* Generate Poynting vector arrows along z */
    poyntingArrows: function (t, nArrows) {
        nArrows = nArrows || 20;
        var arrows = [];
        for (var i = 0; i < nArrows; i++) {
            var z = (i / nArrows) * 10 + 0.25;
            var S = this.poyntingMagnitude(z, t);
            arrows.push({ x: z, y: 0, magnitude: S });
        }
        return arrows;
    },

    /* Generate energy density profile */
    energyProfile: function (t) {
        var points = [];
        var nPoints = 200;
        for (var i = 0; i < nPoints; i++) {
            var z = (i / nPoints) * 10;
            points.push({ x: z, y: this.energyDensity(z, t) });
        }
        return points;
    },

    /* E-wave snapshot */
    eWaveSnapshot: function (t) {
        var points = [];
        var nPoints = 200;
        for (var i = 0; i < nPoints; i++) {
            var z = (i / nPoints) * 10;
            points.push({ x: z, y: this.electricField(z, t) });
        }
        return points;
    }
};
