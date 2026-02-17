import type { Dictionary } from "@/i18n/types";

export interface MenuItem {
  name: string;
  description: string;
  price: string;
  signature?: boolean;
  supplement?: string;
}

export interface MenuCategory {
  title: string;
  items: MenuItem[];
}

export interface MenuFormule {
  title: string;
  description: string;
  price: string;
  items: string[];
}

// ============================================
// MENU DU SOIR
// ============================================

export function getDinerEntrees(t: Dictionary["menu"]): MenuItem[] {
  return [
    { name: t.oeufParfaitName, description: t.oeufParfaitDesc, price: "28€", signature: true },
    { name: t.tartareStJacquesName, description: t.tartareStJacquesDesc, price: "32€" },
    { name: t.foieGrasName, description: t.foieGrasDesc, price: "34€", signature: true },
    { name: t.velouteChataignesName, description: t.velouteChataignesDesc, price: "24€" },
    { name: t.carpaccioBarName, description: t.carpaccioBarDesc, price: "29€" },
    { name: t.langoustinesName, description: t.langoustinesDesc, price: "38€" },
    { name: t.burrataName, description: t.burrataDesc, price: "26€" },
  ];
}

export function getDinerPlats(t: Dictionary["menu"]): MenuItem[] {
  return [
    { name: t.wagyuName, description: t.wagyuDesc, price: "68€", signature: true, supplement: t.wagyuSupplement },
    { name: t.homardName, description: t.homardDesc, price: "62€" },
    { name: t.pigeonName, description: t.pigeonDesc, price: "48€", signature: true },
    { name: t.turbotName, description: t.turbotDesc, price: "54€" },
    { name: t.agneauName, description: t.agneauDesc, price: "46€" },
    { name: t.canardName, description: t.canardDesc, price: "44€" },
    { name: t.risottoCepesName, description: t.risottoCepesDesc, price: "36€" },
  ];
}

export function getDinerDesserts(t: Dictionary["menu"]): MenuItem[] {
  return [
    { name: t.souffleName, description: t.soufffleDesc, price: "22€", signature: true },
    { name: t.millefeuilleName, description: t.millefeuilleDesc, price: "20€" },
    { name: t.sphereChocolatName, description: t.sphereChocolatDesc, price: "22€", signature: true },
    { name: t.tartePommesName, description: t.tartePommesDesc, price: "18€" },
  ];
}

export function getDinerFromages(t: Dictionary["menu"]): MenuItem[] {
  return [
    { name: t.plateauFromagesName, description: t.plateauFromagesDesc, price: "18€" },
  ];
}

export function getDinerAccompagnements(t: Dictionary["menu"]): MenuItem[] {
  return [
    { name: t.pureeTruffeeName, description: t.pureeTruffeeDesc, price: "12€" },
    { name: t.legumesRotisName, description: t.legumesRotisDesc, price: "10€" },
    { name: t.gratinName, description: t.gratinDesc, price: "10€" },
    { name: t.saladeSaisonName, description: t.saladeSaisonDesc, price: "8€" },
  ];
}

export function getDinerSupplements(t: Dictionary["menu"]): MenuItem[] {
  return [
    { name: t.truffeNoireName, description: t.truffeNoireDesc, price: "+25€" },
    { name: t.caviarName, description: t.caviarDesc, price: "+65€" },
    { name: t.accordMetsVinsName, description: t.accordMetsVinsDesc, price: "+55€" },
  ];
}

export function getMenuDegustation(t: Dictionary["menu"]): MenuFormule {
  return {
    title: t.degustationTitle,
    description: t.degustationDesc,
    price: "145€",
    items: [
      t.degustationItem1,
      t.degustationItem2,
      t.degustationItem3,
      t.degustationItem4,
      t.degustationItem5,
      t.degustationItem6,
      t.degustationItem7,
    ],
  };
}

export function getAccordVins(t: Dictionary["menu"]) {
  return {
    title: t.accordVinsTitle,
    description: t.accordVinsDesc,
    price: "+75€",
  };
}

// ============================================
// MENU DU DÉJEUNER
// ============================================

export function getDejeunerFormules(t: Dictionary["menu"]): MenuFormule[] {
  return [
    { title: t.formuleDejeunerTitle, description: t.formuleDejeunerDesc, price: "38€", items: [] },
    { title: t.menuCompletTitle, description: t.menuCompletDesc, price: "48€", items: [] },
  ];
}

export function getDejeunerEntrees(t: Dictionary["menu"]): MenuItem[] {
  return [
    { name: t.velouteJourName, description: t.velouteJourDesc, price: "" },
    { name: t.saladeMesclunName, description: t.saladeMesclunDesc, price: "" },
    { name: t.tartareSaumonName, description: t.tartareSaumonDesc, price: "" },
    { name: t.terrineCampagneName, description: t.terrineCampagneDesc, price: "" },
  ];
}

export function getDejeunerPlats(t: Dictionary["menu"]): MenuItem[] {
  return [
    { name: t.dauradeName, description: t.dauradeDesc, price: "" },
    { name: t.volailleName, description: t.volailleDesc, price: "" },
    { name: t.paveBoeufName, description: t.paveBoeufDesc, price: "", supplement: t.paveBoeufSupplement },
    { name: t.risottoVegetarienName, description: t.risottoVegetarienDesc, price: "" },
  ];
}

export function getDejeunerDesserts(t: Dictionary["menu"]): MenuItem[] {
  return [
    { name: t.cremeBruleeName, description: t.cremeBruleeDesc, price: "" },
    { name: t.moelleuxChocolatName, description: t.moelleuxChocolatDesc, price: "" },
    { name: t.saladeFruitsName, description: t.saladeFruitsDesc, price: "" },
  ];
}

// ============================================
// PLATS SIGNATURE (pour la page d'accueil)
// ============================================

export function getPlatsSignature(t: Dictionary["menu"]) {
  return [
    {
      name: t.oeufParfaitName,
      description: t.sigOeufDesc,
      price: "28€",
      image: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=600&q=80",
    },
    {
      name: t.wagyuName,
      description: t.sigWagyuDesc,
      price: "68€",
      image: "https://images.unsplash.com/photo-1558030006-450675393462?w=600&q=80",
    },
    {
      name: t.souffleName,
      description: t.sigSoufffleDesc,
      price: "22€",
      image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80",
    },
    {
      name: t.homardName,
      description: t.sigHomardDesc,
      price: "62€",
      image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80",
    },
  ];
}
