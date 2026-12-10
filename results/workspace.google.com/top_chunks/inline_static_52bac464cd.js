var cookiepathValue = function () {
      var pna = location.pathname.split('/');
      var cp = '/';
      if (pna.length > 2) {
        cp = '/' + pna[1] + '/';
      }
      return cp;
    };
    var uaRef = function () {
      var dr = document.referrer;
      var internalPaths = /\/(enterprise|work|edu|a\/signup)\//;
      var refPathMatch = dr.match(/\..+?\/([^\?#]*)/);
      var refPath = refPathMatch && refPathMatch.length > 1 ? '/' + refPathMatch[1] : '';
      var refHostMatch = dr.match(/\/\/(.+?)\//);
      var refHost = refHostMatch && refHostMatch.length > 1 ? refHostMatch[1] : '';
      var newRef = '';
      if (!(refPath.match(internalPaths) && refHost.match(/\.google(?:goro)?\./))) {
        newRef = dr.split('?')[0];
      }
      return newRef;
    };

    const uaProps = {
      'uaReferrer': uaRef(),
      'country': GWS_GLOBAL_SETTINGS.country,
      'region': GWS_GLOBAL_SETTINGS.region,
      'language': GWS_GLOBAL_SETTINGS.language,
      'host': location.host,
      'hostNoSub': location.host.replace(/^(.+\.)google/g, "google"),
      'path': location.pathname,
      'cookiePath': cookiepathValue(),
      'cookiePathCopy': ['/work/apps/business/', 'intl'],
      'file': 'index.html',
      'fileNoSuffix': 'index'
    };

    const expProps = {
      'experimentName': GWS_GLOBAL_SETTINGS.experimentName,
      'experimentID': GWS_GLOBAL_SETTINGS.experimentId
    };

    dataLayer = GWS_GLOBAL_SETTINGS.experimentId ? [Object.assign(expProps, uaProps)] : [uaProps];

    var originPath = localStorage.getItem('CONTACT_FORM::ORIGIN');
    if (originPath) {
      dataLayer[0]['pageNameOverride'] = originPath;
      dataLayer[0]['gtm.blacklist'] = ['customScripts', 'nonGoogleScripts', 'nonGooglePixels', 'customPixels'];
    }
    localStorage.removeItem('CONTACT_FORM::ORIGIN');