var capabilities = {
      'browserName': 'chrome',
      'bitbar:options': {
            'project': 'Plataforma de Vendas F&I',
            'testrun': 'Teste',
            'apiKey': '75K0szngKJjv4v0AoQPwVrkZUO1gTJoR',
            'osVersion': '10',
            'resolution': '1920x1080',
            'seleniumVersion': '3',
      'browserVersion': '138',
      'platformName': 'Windows',
'frameworkId': '18'
      }
  };
 
var server = "https://selenium-honda-brazil.bitbar.com/wd/hub";
Browsers.RemoteItem(server, capabilities).Run("https://fi.sandbox.banco-honda.stefanini.io/");