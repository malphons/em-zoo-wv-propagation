/* ============================================================
   Plane Waves & Polarization — Item Data
   Animated E and H vectors with polarization ellipse.
   E = E0 exp[j(wt - kz)], eta = sqrt(mu/eps)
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
    E0x: 1.0,     /* x-component amplitude */
    E0y: 0.0,     /* y-component amplitude (0 = linear, nonzero = elliptical) */
    phaseDelta: 0, /* phase difference between Ex and Ey (pi/2 = circular) */
    omega: 2 * Math.PI,
    mu_r: 1.0,
    eps_r: 1.0,

    /* Wave impedance eta = sqrt(mu/eps) */
    impedance: function () {
        return Math.sqrt(this.mu_r / this.eps_r);
    },

    /* Phase velocity */
    phaseVelocity: function () {
        return 1.0 / Math.sqrt(this.mu_r * this.eps_r);
    },

    wavenumber: function () {
        return this.omega / this.phaseVelocity();
    },

    /* E-field at position z and time t */
    electricField: function (z, t) {
        var k = this.wavenumber();
        var phase = this.omega * t - k * z;
        return {
            x: this.E0x * Math.cos(phase),
            y: this.E0y * Math.cos(phase + this.phaseDelta)
        };
    },

    /* H-field at position z and time t (H = E / eta, rotated) */
    magneticField: function (z, t) {
        var eta = this.impedance();
        var E = this.electricField(z, t);
        return {
            x: -E.y / eta,
            y: E.x / eta
        };
    },

    /* Generate E-wave snapshot along z at time t */
    eWaveSnapshot: function (t) {
        var points = [];
        var nPoints = 200;
        for (var i = 0; i < nPoints; i++) {
            var z = (i / nPoints) * 10;
            var E = this.electricField(z, t);
            points.push({ x: z, y: E.x });
        }
        return points;
    },

    /* Generate H-wave snapshot along z at time t */
    hWaveSnapshot: function (t) {
        var points = [];
        var nPoints = 200;
        for (var i = 0; i < nPoints; i++) {
            var z = (i / nPoints) * 10;
            var H = this.magneticField(z, t);
            points.push({ x: z, y: H.y });
        }
        return points;
    },

    /* Polarization ellipse points */
    polarizationEllipse: function (nPoints) {
        nPoints = nPoints || 100;
        var pts = [];
        for (var i = 0; i < nPoints; i++) {
            var phase = (2 * Math.PI * i) / nPoints;
            pts.push({
                x: this.E0x * Math.cos(phase),
                y: this.E0y * Math.cos(phase + this.phaseDelta)
            });
        }
        return pts;
    },

    presets: {
        linear: { E0x: 1.0, E0y: 0.0, phaseDelta: 0 },
        circular: { E0x: 1.0, E0y: 1.0, phaseDelta: Math.PI / 2 },
        elliptical: { E0x: 1.0, E0y: 0.6, phaseDelta: Math.PI / 4 },
        linear45: { E0x: 1.0, E0y: 1.0, phaseDelta: 0 }
    }
};
