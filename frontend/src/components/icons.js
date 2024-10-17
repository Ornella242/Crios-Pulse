
import { ReactComponent as ReactIcon } from "./icons/react.svg";
import { ReactComponent as AngularIcon } from "./icons/angular.svg";
import { ReactComponent as DenoIcon } from "./icons/deno.svg";
import { ReactComponent as JSIcon } from "./icons/javascript.svg";
import { ReactComponent as NPMIcon } from "./icons/npm.svg";
import { ReactComponent as TSIcon } from "./icons/typescript.svg";
import { ReactComponent as VueIcon } from "./icons/vue.svg";
import { ReactComponent as ReduxIcon } from "./icons/redux.svg";

export const icons = [
  { size: "lg", type: "fill", icon: <ReactIcon /> },
  { size: "sm", type: "outline", icon: null },
  {
    size: "lg",
    type: "outline",
    icon: <AngularIcon />,
  },
  { size: "sm", type: "fill", icon: null },
  { size: "lg", type: "outline", icon: <DenoIcon /> },
  { size: "sm", type: "outline", icon: null },
  { size: "md", type: "fill", icon: <VueIcon /> },
  { size: "sm", type: "fill", icon: null },
  { size: "md", type: "outline", icon: null },
  { size: "sm", type: "outline", icon: null },
  { size: "md", type: "outline", icon: null },
  { size: "lg", type: "outline", icon: <JSIcon /> },
  { size: "md", type: "fill", icon: null },
  { size: "sm", type: "outline", icon: null },
  { size: "lg", type: "fill", icon: null },
  { size: "md", type: "fill", icon: null },
  { size: "sm", type: "fill", icon: <ReduxIcon /> },
  { size: "md", type: "fill", icon: null },
  { size: "sm", type: "fill", icon: null },
  { size: "lg", type: "fill", icon: <TSIcon /> },
  { size: "sm", type: "outline", icon: null },
  { size: "md", type: "fill", icon: <NPMIcon /> },
  { size: "md", type: "outline", icon: null },
];

