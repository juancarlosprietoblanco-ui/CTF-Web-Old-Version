import Angular from "../../../../assets/svg/Angular";
import Css from "../../../../assets/svg/Css";
import Html from "../../../../assets/svg/Html";
import Js from "../../../../assets/svg/JS";
import React from "../../../../assets/svg/React";
import Styled from "../../../../assets/svg/Styled";
import Tsx from "../../../../assets/svg/Tsx";
import VueJs from "../../../../assets/svg/VueJs";
import Blazor from "../../../../assets/svg/Blazor";
import CubeInfoMotion from "../../../../components/CubeInfoMotion";
import { Bold, ContainerTool, SectionTool } from "./style";
import Net from "../../../../assets/svg/Net";
import PHP from "../../../../assets/svg/PHP";
import NetCore from "../../../../assets/svg/NetCore";
import Sql from "../../../../assets/svg/Sql";
import Azure from "../../../../assets/svg/Azure";
import { useState } from "react";

const ToolsProgram = () => {
  const initialState = {
    Frontend: null,
    Backend: null,
    Data: null,
  };

  const [activeIndex, setActiveIndex] = useState<{
    [key: string]: number | null;
  }>(initialState);

  const handleCubeClick = (index: number, group: string) => {
    setActiveIndex((prev) => ({
      ...initialState, // Restablecer todos los estados a null
      [group]: prev[group] === index ? null : index,
    }));
  };
  const Frontend = [
    {
      titleText: "Html",
      definitionText:
        "Es el lenguaje estándar para crear páginas web y aplicaciones web. Se utiliza para estructurar y presentar el contenido en línea.",
      topImage: <Html />,
    },
    {
      titleText: "Css",
      definitionText:
        "Es un lenguaje de diseño utilizado para describir la presentación de un documento escrito en HTML. Se utiliza para definir el diseño, los colores y otros aspectos visuales de un sitio web.",
      topImage: <Css />,
    },
    {
      titleText: "Styled",
      definitionText:
        "Biblioteca para React que permite escribir estilos CSS directamente en los componentes, simplificando la creación y el mantenimiento de estilos personalizados.",
      topImage: <Styled />,
    },
    {
      titleText: "Js",
      definitionText:
        "JavaScript es un lenguaje de programación comúnmente utilizado para crear interactividad en páginas web. ",
      topImage: <Js />,
    },
    {
      titleText: "Tsx",
      definitionText:
        "TypeScript es un superconjunto de JavaScript que agrega tipado estático y otros elementos al lenguaje.",
      topImage: <Tsx />,
    },
    {
      titleText: "React",
      definitionText:
        "Es una biblioteca de JavaScript utilizada para construir interfaces de usuario, especialmente para aplicaciones de página única. Facilita la creación de componentes reutilizables y el manejo eficiente del estado de la aplicación.",
      topImage: <React />,
    },
    {
      titleText: "Angular",
      definitionText:
        "Es un framework de aplicaciones web desarrollado en TypeScript y mantenido por Google. Se utiliza para crear aplicaciones web de una sola página y aplicaciones web basadas en el modelo de vista del controlador.",
      topImage: <Angular />,
    },
    {
      titleText: "VueJs",
      definitionText:
        "Es un framework progresivo de JavaScript utilizado para crear interfaces de usuario y aplicaciones de una sola página. Es fácil de integrar con otros proyectos y bibliotecas, lo que lo hace popular entre los desarrolladores.",
      topImage: <VueJs />,
    },
    {
      titleText: "Blazor",
      definitionText:
        " Es un framework de Microsoft para crear aplicaciones web interactivas de una sola página utilizando C#. Blazor permite a los desarrolladores crear aplicaciones web completas utilizando el lenguaje de programación C#.",
      topImage: <Blazor />,
    },
  ];

  const Backend = [
    {
      titleText: "Net",
      definitionText:
        "Es un framework de software desarrollado por Microsoft que se utiliza para construir y ejecutar aplicaciones en la plataforma Windows. Proporciona un entorno para desarrollar diversas aplicaciones, desde aplicaciones de escritorio hasta aplicaciones web.",
      topImage: <Net />,
    },
    {
      titleText: "PHP",
      definitionText:
        "Es un lenguaje de scripting del lado del servidor diseñado para el desarrollo web. Se utiliza comúnmente para la creación de aplicaciones web dinámicas y sitios web interactivos.",
      topImage: <PHP />,
    },
    {
      titleText: "NetCore",
      definitionText:
        "Es una plataforma de software de código abierto desarrollada por Microsoft y la comunidad .NET. Es multiplataforma y se utiliza para construir aplicaciones modernas y de alto rendimiento.",
      topImage: <NetCore />,
    },
  ];
  const Data = [
    {
      titleText: "Sql",
      definitionText:
        "Es un lenguaje de programación utilizado para administrar y manipular bases de datos relacionales. Se utiliza para realizar consultas, actualizaciones, inserciones y eliminaciones de datos en una base de datos.",
      topImage: <Sql />,
    },
    {
      titleText: "Azure",
      definitionText:
        "Es la plataforma de computación en la nube de Microsoft que proporciona servicios para construir, implementar y administrar aplicaciones a través de una red global de centros de datos administrados por Microsoft.",
      topImage: <Azure />,
    },
  ];
  return (
    <SectionTool>
      <h2>
        Tenemos proyectos de todo tipo, pero fundamentalmente, trabajamos con
        las siguientes tecnologías
      </h2>
      <Bold>Frontend</Bold>
      <ContainerTool>
        {Frontend.map((item, index) => (
          <CubeInfoMotion
            key={index}
            titleText={item.titleText}
            definitionText={item.definitionText}
            topImage={item.topImage}
            isActive={activeIndex.Frontend === index}
            onClick={() => handleCubeClick(index, "Frontend")}
          />
        ))}
      </ContainerTool>
      <Bold>Backend</Bold>
      <ContainerTool>
        {Backend.map((item, index) => (
          <CubeInfoMotion
            key={index}
            titleText={item.titleText}
            definitionText={item.definitionText}
            topImage={item.topImage}
            isActive={activeIndex.Backend === index}
            onClick={() => handleCubeClick(index, "Backend")}
          />
        ))}
      </ContainerTool>
      <Bold>Data base, Devops & Cloud</Bold>
      <ContainerTool>
        {Data.map((item, index) => (
          <CubeInfoMotion
            key={index}
            titleText={item.titleText}
            definitionText={item.definitionText}
            topImage={item.topImage}
            isActive={activeIndex.Data === index}
            onClick={() => handleCubeClick(index, "Data")}
          />
        ))}
      </ContainerTool>
    </SectionTool>
  );
};

export default ToolsProgram;
