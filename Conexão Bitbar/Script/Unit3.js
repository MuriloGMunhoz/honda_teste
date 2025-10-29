

Given("que esteja logado no plataforma", function (){
  Browsers.Item(btChrome).Run("https://fi.sandbox.banco-honda.stefanini.io/")
  let browser = Aliases.browser;
  let page = browser.pageHondaBanco;
  let textbox = page.textboxCampoObrigatRio;
  aqObject.CheckProperty(textbox, "ObjectLabel", cmpEqual, "Código da Empresa");
  textbox.SetText("1019252");
  textbox = page.textboxUsuRio;
  aqObject.CheckProperty(textbox, "ObjectLabel", cmpEqual, "Usuário");
  textbox.SetText("IHSMASTER");
  let passwordBox = page.passwordboxCampoObrigatRio;
  aqObject.CheckProperty(passwordBox, "ObjectLabel", cmpEqual, "Senha");
  passwordBox.Click();
  passwordBox.SetText("teste1");
  browser.pageHondaBanco.buttonSigninbutton.ClickButton();
});

Given("clico em entrada de proposta", function (){
  let browser = Aliases.browser;
  let button = browser.pageHondaBanco2.buttonProposalEntry;
  aqObject.CheckProperty(button, "ObjectLabel", cmpEqual, "Entrada de Proposta");
  browser.BrowserWindow.Maximize();
  button.ClickButton();
});

Given("preencho os dados básicos com CPF, celular, tipo do bem {arg}, ano de fabricação {arg}, ano do modelo {arg}, modelo {arg}, valor do bem {arg}, valor de entrada {arg} e clico em enviar", function (tipobem, anofabricacao, anomodelo, modelo, valorbem, valorentrada){
  let browser = Aliases.browser;
  let page = browser.pageHondaBanco3;
  let textbox = page.textboxCpfCnpj;
  aqObject.CheckProperty(textbox, "Enabled", cmpEqual, true);
  browser.BrowserWindow.Maximize();
  textbox.Click();
  textbox.SetText("00628713312");
  textbox = page.textboxCelular;
  aqObject.CheckProperty(textbox, "ObjectLabel", cmpEqual, "Celular *");
  textbox.Click();
  textbox.SetText("22997684532");
  let button = page.buttonNO;
  aqObject.CheckProperty(button, "ObjectLabel", cmpEqual, "Não");
  button.ClickButton();
  let numberInput = page.numberinputAnoFabricaO;
  aqObject.CheckProperty(numberInput, "ObjectLabel", cmpEqual, "Ano Fabricação *");
  page.buttonOpen.ClickButton();
  numberInput.Keys("[Down][Down][Enter]");
  numberInput = page.numberinputAnoModelo;
  aqObject.CheckProperty(numberInput, "ObjectLabel", cmpEqual, "Ano Modelo *");
  page.buttonOpen2.ClickButton();
  numberInput.Keys("[Down][Down][Enter]");
  textbox = page.textboxModelo;
  aqObject.CheckProperty(textbox, "ObjectLabel", cmpEqual, "Modelo *");
  page.buttonOpen3.ClickButton();
  aqUtils.Delay(4000);
  textbox.Keys("[Down][Down][Down][Down][Enter]");
  textbox = page.textboxValorDoBem;
  aqObject.CheckProperty(textbox, "ObjectLabel", cmpEqual, "Valor do Bem *");
  textbox.Click();
  textbox.SetText(valorbem);
  textbox = page.textboxValorDeEntrada;
  aqObject.CheckProperty(textbox, "ObjectLabel", cmpEqual, "Valor de Entrada");
  textbox.Click();
  textbox.SetText(valorentrada);
  let checkbox = page.checkboxScrAuthorization;
  aqObject.CheckProperty(checkbox, "Enabled", cmpEqual, true);
  checkbox.ClickChecked(true);
  button = page.buttonSendbutton;
  aqObject.CheckProperty(button, "ObjectLabel", cmpEqual, "Enviar");
  button.ClickButton();
  aqUtils.Delay(47000);
});

Given("seleciono o plano e clico em não da opção SPF", function (){
  let browser = Aliases.browser;
  let radioButton = browser.pageHondaBanco4.radiobutton;
  radioButton.Click();
});

Given("clico em sim no modal do SPF e clico em continuar", function (){
  let browser = Aliases.browser;
  let page = browser.pageHondaBanco4;
  let button = page.footerTemCertezaQueDesejaRemover.buttonSim;
  aqObject.CheckProperty(button, "ObjectLabel", cmpEqual, "Sim");
  browser.BrowserWindow.Maximize();
  button.ClickButton();
  aqUtils.Delay(6000);
  button = page.buttonContinuar;
  aqObject.CheckProperty(button, "ObjectLabel", cmpEqual, "Continuar");
  button.ClickButton();
});

Given("clico em preencher proposta na tela simulador", function (){
  let browser = Aliases.browser;
  let button = browser.pageHondaBanco4.buttonConfirmmodalprimarybutton;
  aqObject.CheckProperty(button, "ObjectLabel", cmpEqual, "Preencher Proposta");
  browser.BrowserWindow.Maximize();
  button.ClickButton();
});

Given("seleciono o vendedor ANDREIA e clico em continuar na tela pré-analise", function (){
  let browser = Aliases.browser;
  let page = browser.pageHondaBanco5;
  aqObject.CheckProperty(page.panelVendedor, "contentText", cmpEqual, "Vendedor\n*\nVendedor\n*");
  browser.BrowserWindow.Maximize();
  page.buttonOpen.ClickButton();
  aqUtils.Delay(3000);
  page.textboxVendedor.Keys("[Down][Enter]");
  let button = page.buttonContinuebutton;
  aqObject.CheckProperty(button, "ObjectLabel", cmpEqual, "Continuar");
  button.ClickButton();
});

Given("clico em continuar na tela simulação", function (){
  let browser = Aliases.browser;
  let button = browser.pageHondaBanco5.buttonContinuebutton;
  aqObject.CheckProperty(button, "ObjectLabel", cmpEqual, "Continuar");
  browser.BrowserWindow.Maximize();
  button.ClickButton();
});

Given("preencho os dados pessoais com data de nascimento {arg}, sexo, naturalidade, nacionalidade, estado cívil, tipo de documento, número de documento {arg}, nome da mãe, nome do pai, email, telefone e clico no botão continuar na tela dados básicos", function (datanascimento, numerodocumento){
  let browser = Aliases.browser;
  let page = browser.pageHondaBanco5;
  let textbox = page.textnodeSCio;
  let textbox2 = textbox.textnodeTreeitem.textboxNome;
  aqObject.CheckProperty(textbox2, "ObjectLabel", cmpEqual, "Nome *");
  browser.BrowserWindow.Maximize();
  textbox2.Click();
  textbox2.SetText("jorge dias");
  textbox2 = textbox.textboxNascimento;
  aqObject.CheckProperty(textbox2, "ObjectLabel", cmpEqual, "Nascimento *");
  textbox2.Click();
  textbox2.SetText(datanascimento);
  textbox2 = textbox.textnodePedroDiasFernandes;
  let textbox3 = textbox2.textboxGNero;
  aqObject.CheckProperty(textbox3, "ObjectLabel", cmpEqual, "Gênero *");
  textbox2.buttonOpen5.ClickButton();
  textbox3.Keys("[Down][Enter]");
  textbox2 = textbox.textboxNaturalidade;
  aqObject.CheckProperty(textbox2, "ObjectLabel", cmpEqual, "Naturalidade *");
  textbox2.Click();
  textbox2.SetText("brasileiro");
  aqObject.CheckProperty(page.panelNacionalidade, "contentText", cmpEqual, "Nacionalidade\n*\nNacionalidade\n*");
  textbox2 = textbox.textboxEstadoCVil;
  aqObject.CheckProperty(textbox2, "ObjectLabel", cmpEqual, "Estado Cívil *");
  page.buttonOpen11.ClickButton();
  textbox2.Keys("[Down][Down][Down][Enter]");
  textbox2 = textbox.textboxTipoDeDoc;
  aqObject.CheckProperty(textbox2, "ObjectLabel", cmpEqual, "Tipo de Doc. *");
  page.buttonOpen12.ClickButton();
  textbox2.Keys("[Down][Down][Down][Down][Enter]");
  textbox2 = page.textboxNMeroDoDoc;
  aqObject.CheckProperty(textbox2, "ObjectLabel", cmpEqual, "Número do Doc. *");
  textbox2.Click();
  textbox2.SetText(numerodocumento);
  textbox2 = textbox.textboxNomeDaME;
  aqObject.CheckProperty(textbox2, "ObjectLabel", cmpEqual, "Nome da Mãe *");
  textbox2.Click();
  textbox2.SetText("maria diniz");
  textbox2 = textbox.textboxNomeDoPai;
  aqObject.CheckProperty(textbox2, "ObjectLabel", cmpEqual, "Nome do Pai");
  textbox2.Click();
  textbox2.SetText("pedro sousa");
  textbox2 = textbox.textboxEscolaridade;
  aqObject.CheckProperty(textbox2, "ObjectLabel", cmpEqual, "Escolaridade *");
  page.buttonOpen.ClickButton();
  textbox2.Keys("[Down][Down][Down][Down][Down][Enter]");
  textbox = page.textboxEMail;
  aqObject.CheckProperty(textbox, "ObjectLabel", cmpEqual, "E-mail *");
  textbox.Click();
  textbox.SetText("wherbethdinizs@gmail.com");
  textbox = page.textboxTelResidencial;
  aqObject.CheckProperty(textbox, "ObjectLabel", cmpEqual, "Tel. Residencial");
  textbox.Click();
  textbox.SetText("2225694532");
  let button = page.buttonContinuebutton;
  aqObject.CheckProperty(button, "ObjectLabel", cmpEqual, "Continuar");
  button.ClickButton();
});

Given("preencho o endereço do cliente com cep da casa {arg}, número da casa {arg} e clico em continuar na tela endereço", function (cepcasa, numerocasa){
  let browser = Aliases.browser;
  let page = browser.pageHondaBanco5;
  let textbox = page.textboxCep;
  aqObject.CheckProperty(textbox, "ObjectLabel", cmpEqual, "CEP *");
  browser.BrowserWindow.Maximize();
  textbox.Click();
  textbox.SetText(cepcasa);
  textbox = page.textboxNMero;
  aqObject.CheckProperty(textbox, "ObjectLabel", cmpEqual, "Número *");
  textbox.Click();
  aqUtils.Delay(4000);
  textbox.SetText(numerocasa);
  textbox = page.textboxComplemento;
  aqObject.CheckProperty(textbox, "ObjectLabel", cmpEqual, "Complemento");
  textbox.Click();
  textbox.SetText("casa 3");
  let button = page.buttonContinuebutton;
  aqObject.CheckProperty(button, "ObjectLabel", cmpEqual, "Continuar");
  button.ClickButton();
});

Given("preencho os dados profissionais com profissão, data de admissão, nome da empresa, ocupação, renda principal, cep da empresa {arg}, número comercial {arg}, telefone comercial, patrimônio e clico em continuar na tela dados profissionais", function (cepempresa, numerocomercial){
  let browser = Aliases.browser;
  let page = browser.pageHondaBanco5;
  let textbox = page.textnodeSCio;
  let textbox2 = textbox.textboxProfissO;
  aqObject.CheckProperty(textbox2, "ObjectLabel", cmpEqual, "Profissão *");
  browser.BrowserWindow.Maximize();
  page.buttonOpen13.ClickButton();
  aqUtils.Delay(3000);
  textbox2.Keys("[Down][Down][Down][Enter]");
  textbox2 = textbox.textboxDataDeAdmissO;
  aqObject.CheckProperty(textbox2, "ObjectLabel", cmpEqual, "Data de Admissão *");
  page.panel4.Click();
  textbox2.SetText("21052000");
  textbox2 = textbox.textboxNomeDaEmpresa;
  aqObject.CheckProperty(textbox2, "ObjectLabel", cmpEqual, "Nome da Empresa *");
  textbox2.Click();
  textbox2.SetText("full color");
  textbox2 = textbox.textboxNaturezaDaOcupaO;
  aqObject.CheckProperty(textbox2, "ObjectLabel", cmpEqual, "Natureza da Ocupação *");
  page.buttonOpen2.ClickButton();
  textbox2.Keys("[Down][Down][Down][Down][Down][Enter]");
  textbox2 = page.textboxRendaPrincipal;
  aqObject.CheckProperty(textbox2, "ObjectLabel", cmpEqual, "Renda Principal *");
  textbox2.Click();
  textbox2.SetText("R$ 1200000");
  textbox2 = textbox.textboxCepDaEmpresa;
  aqObject.CheckProperty(textbox2, "ObjectLabel", cmpEqual, "CEP da Empresa *");
  textbox2.Click();
  textbox2.SetText(cepempresa);
  textbox2 = page.textboxNMero;
  aqObject.CheckProperty(textbox2, "ObjectLabel", cmpEqual, "Número *");
  textbox2.Click();
  aqUtils.Delay(4000);
  textbox2.SetText(numerocomercial);
  textbox2 = textbox.textboxTelDaEmpresa;
  aqObject.CheckProperty(textbox2, "ObjectLabel", cmpEqual, "Tel. da Empresa *");
  textbox2.Click();
  textbox2.SetText("2226459165");
  textbox2 = textbox.textboxPatrimNio;
  aqObject.CheckProperty(textbox2, "ObjectLabel", cmpEqual, "Patrimônio *");
  page.buttonOpen14.ClickButton();
  textbox2.Keys("[Down][Enter]");
  let button = page.buttonContinuebutton;
  aqObject.CheckProperty(button, "ObjectLabel", cmpEqual, "Continuar");
  button.ClickButton();
});

Given("clico em sim do modal de aceite da proposta", function (){
  let browser = Aliases.browser;
  let button = browser.pageHondaBanco5.buttonConfirmmodalprimarybutton;
  aqObject.CheckProperty(button, "ObjectLabel", cmpEqual, "Sim");
  browser.BrowserWindow.Maximize();
  button.ClickButton();
});

When("clico no checkbox da proposta e clico em enviar na tela resumo da proposta", function (){
  let browser = Aliases.browser;
  browser.BrowserWindow.Maximize();
  let page = browser.pageHondaBanco5;
  page.checkboxBacenauthorization.ClickChecked(true);
  let button = page.buttonContinuebutton;
  aqObject.CheckProperty(button, "ObjectLabel", cmpEqual, "Enviar");
  button.ClickButton();
});

Then("deve exibir o número da proposta 4W no modal de informaçoes da proposta", function (){
 
});