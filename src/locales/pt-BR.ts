import { SYS_PAGE } from "../constants/sysPages"
import { THEME_PREFERENCE as THEMES } from "../constants/sysThemes"
import { SYS_LANGUAGE } from "../constants/sysLanguages"
import { SYS_UNIT } from "../constants/sysUnits"
import { FORM_TYPE } from "../constants/components/forms"
import { USER_MOOD } from "../constants/components/appItems"
import { DAY_PERIOD } from "../constants/dates"
import { SYS_COLOR_THEME } from "../constants/sysColorSchemes"
import { SYS_PREFERENCE } from "../constants/sysPreferences"
import { ROUTE_ADMIN } from "./projectConfig"

export default {
    pageTitle: {
        [SYS_PAGE.HOME]: "Página Inicial",
        [SYS_PAGE.REGISTRIES]: "Gerenciar Dados Médicos",
        [SYS_PAGE.PATIENT_DATA]: "Dados do Paciente",
        [SYS_PAGE.WEEK_SCHEDULE]: "Medicamentos da Semana",

        [SYS_PAGE.QUICK_ACCESS]: "Customizar Acesso Rápido",

        [SYS_PAGE.VITAL_SIGNS]: "Sinais Vitais",
        [SYS_PAGE.FOLLOW_UPS]: "Acompanhamento Fisiológico e Comportamental",
        [SYS_PAGE.REGISTER]: "Registrar",

        [SYS_PAGE.EMERGENCY_DATA]: "Dados de Emergência",

        [SYS_PAGE.MEDICINES]: "Medicamentos",
        [SYS_PAGE.ALLERGIES]: "Alergias",
        [SYS_PAGE.DOCTORS]: "Médicos",
        [SYS_PAGE.CAREGIVERS]: "Cuidadores",
        [SYS_PAGE.HEALTH_PLANS]: "Planos de Saúde",
        [SYS_PAGE.EMERGENCY_CONTACTS]: "Contatos de Emergência",

        [SYS_PAGE.DATA_MANAGEMENT]: "Gerenciamento de Dados",

        [SYS_PAGE.IMPORT]: "Importar Dados",
        [SYS_PAGE.IMPORT_P2P]: "Importar Via P2P",
        [SYS_PAGE.IMPORT_QR_CODE]: "Importar Via Código QR",
        [SYS_PAGE.IMPORT_FILE]: "Importar Arquivo de Recuperação",

        [SYS_PAGE.EXPORT]: "Exportar Dados",
        [SYS_PAGE.EXPORT_JSON]: "Exportar Arquivo de Recuperação",
        [SYS_PAGE.EXPORT_QR_CODE]: "Exportar Via Código QR",

        [SYS_PAGE.USER_MANUAL]: "Manual do Usuário",
        [SYS_PAGE.TERMS]: "Termos",

        [SYS_PAGE.BODY_TEMPERATURE]: "Temperatura Corporal",
        [SYS_PAGE.BLOOD_PRESSURE]: "Pressão Arterial",
        [SYS_PAGE.OXYGEN_SATURATION]: "Saturação de Oxigênio",
        [SYS_PAGE.BLOOD_GLUCOSE]: "Glicemia",
        [SYS_PAGE.HEART_RATE]: "Frequência Cardíaca",

        [SYS_PAGE.MOOD]: "Humor",
        [SYS_PAGE.PAIN_LEVEL]: "Nível de Dor",
        [SYS_PAGE.SLEEP]: "Qualidade do Sono",
        [SYS_PAGE.WATER_INTAKE]: "Ingestão de Água",
        [SYS_PAGE.MEAL_ACCEPTANCE]: "Aceitação de Refeições",
        [SYS_PAGE.WEIGHT]: "Peso Corporal",
        [SYS_PAGE.NECESSITIES]: "Controle de Evacuação e Diurese",

        [SYS_PAGE.NOTIFICATIONS]: "Notificações",
        [SYS_PAGE.ERASE]: "Apagar Dados",
        [SYS_PAGE.PREFERENCES]: "Preferências",
        [SYS_PAGE.ABOUT]: "Sobre o FacilCare"
    },

    meta: {
        [SYS_PAGE.HOME]: "Início",
        [SYS_PAGE.REGISTRIES]: "Registros",
        [SYS_PAGE.PATIENT_DATA]: "Dados do Paciente",
        [SYS_PAGE.WEEK_SCHEDULE]: "Medicamentos da Semana",

        [SYS_PAGE.QUICK_ACCESS]: "Customizar Acesso Rápido",

        [SYS_PAGE.MONITORING]: "Monitoramento",
        [SYS_PAGE.MANAGE]: "Gerenciamento",
        [SYS_PAGE.EMERGENCY_DATA]: "Dados de Emergência",
        [SYS_PAGE.PREFERENCES]: "Preferências",
        register: "Registrar",
        [SYS_PAGE.USER_MANUAL]: "Manual do Usuário",
        [SYS_PAGE.TERMS]: "Termos",
        notFound: 'Página não encontrada',
        [SYS_PAGE.ERASE]: "Apagar Dados",
        [SYS_PAGE.IMPORT]: "Importar Dados",
        [SYS_PAGE.EXPORT]: "Exportar Dados",
        [SYS_PAGE.DATA_MANAGEMENT]: "Gerenciamento de Dados",
        [SYS_PAGE.ABOUT]: "Sobre"
    },

    utils: {
        hello: "Olá",
        edit: "Editar",
        understood: "Entendi",
        quickAccess: "Acesso Rápido",
        later: "Depois",
        updateNow: "Atualizar Agora",
        developedBy: "Desenvolvido por",
        addSchedule: "Adicionar Horário",

        administered: "Administrados",
        pending: "Pendentes",

        all: "Tudo",
        today: "Hoje",

        dropHere: "Solte o arquivo aqui",

        confirm: "Confirmar",
        cancel: "Cancelar",

        yes: "Sim",
        no: "Não",

        deleteAccount: "Apagar Dados",
        homePage: "Voltar à página inicial",
        years: "anos",
        back: "Clique aqui para voltar",
        selectOption: "Selecione uma opção",
        pageFallback: {
            title: "Página não encontrada",
            button: "Clique aqui para voltar para a página inicial"
        },
        notFoundCard: {
            item: "Nenhum item encontrado...",
            notification: "Nenhuma nova notificação encontrada...",
            noMedicinesToday: "Nenhum medicamento a ser administrado hoje!"
        },
        vitalSign: "Sinal Vital",
        followUp: "Acompanhamento",
        measurements: "Medições",

        bloodPressure: "Pressão Arterial",
        systolic: "Sistólica",
        diastolic: "Diastólica",

        delete: "Deletar",
        viewAdministered: "Visualizar medicamentos administrados"
    },

    dayPeriod: {
        [DAY_PERIOD.MORNING]: {
            label: "Manhã",
            greetings: "Bom dia",
        },

        [DAY_PERIOD.EVENING]: {
            label: "Noite",
            greetings: "Boa noite",
        },

        [DAY_PERIOD.AFTERNOON]: {
            label: "Tarde",
            greetings: "Boa tarde",
        }
    },

    options: {
        speciality: {
            cardiology: "Cardiologista",
            dermatology: "Dermatologista",
            endocrinology: "Endocrinologista",
            geriatrics: "Geriatra",
            gynecology: "Ginecologista",
            neurology: "Neurologista",
            ophthalmology: "Oftalmologista",
            orthopedics: "Ortopedista",
            pediatrics: "Pediatra",
            psychiatry: "Psiquiatra",
            psychologist: "Psicólogo",
            generalPractice: "Médico Geral",
            other: "Outro"
        },
        kinship: {
            son: "Filho",
            daughter: "Filha",
            father: "Pai",
            mother: "Mãe",
            uncle: "Tio",
            auntie: "Tia",
            grandmother: "Avó",
            grandfather: "Avô",
            husband: "Marido",
            wife: "Esposa",
            cousin: "Primo(a)",
            friend: "Amigo(a)",
            other: "Outro"
        },
        routeAdmin: {
            [ROUTE_ADMIN.ORAL]: "Oral",
            [ROUTE_ADMIN.TOPICAL]: "Tópica (Cutânea)",
            [ROUTE_ADMIN.INTRAVENOUS]: "Intravenosa",
            [ROUTE_ADMIN.SUSPENSORION]: "Suspensão"
        },
        bloodType: {
            o_negative: "O-",
            o_positive: "O+",
            a_negative: "A-",
            a_positive: "A+",
            b_negative: "B-",
            b_positive: "B+",
            ab_negative: "AB-",
            ab_positive: "AB+"
        },
        [SYS_PREFERENCE.UNIT]: {
            [SYS_UNIT.METRIC]: "Métrico",
            [SYS_UNIT.IMPERIAL]: "Imperial"
        },
        [SYS_PREFERENCE.THEME]: {
            [THEMES.DARK]: "Tema Escuro",
            [THEMES.LIGHT]: "Tema Claro",
            [THEMES.HIGH_CONTRAST]: "Alto Contraste",
            [THEMES.SYSTEM]: "Seguir Sistema"
        },
        [SYS_PREFERENCE.LANGUAGE]: {
            [SYS_LANGUAGE.PT_BR]: "Português Brasil",
            [SYS_LANGUAGE.EN_US]: "Inglês"
        },
        [SYS_PREFERENCE.SCHEME]: {
            [SYS_COLOR_THEME.BLUE]: "Azul",
            [SYS_COLOR_THEME.RED]: "Vermelho",
            [SYS_COLOR_THEME.GREEN]: "Verde",
            [SYS_COLOR_THEME.YELLOW]: "Amarelo",
            [SYS_COLOR_THEME.PURPLE]: "Roxo",
            [SYS_COLOR_THEME.ORANGE]: "Laranja",
        }
    },

    views: {
        [SYS_PAGE.HOME]: {
            todaysMedicines: "Medicamentos do Dia",
            newMedicine: "Novo Medicamento",
            quickAccess: {
                [SYS_PAGE.VITAL_SIGNS]: { title: "Sinais Vitais" },
                [SYS_PAGE.FOLLOW_UPS]: { title: "Acompanhamentos" },

                [SYS_PAGE.MOOD]: { title: "Humor" },
                [SYS_PAGE.PAIN_LEVEL]: { title: "Nível Dor" },
                [SYS_PAGE.SLEEP]: { title: "Sono" },
                [SYS_PAGE.WATER_INTAKE]: { title: "Água" },
                [SYS_PAGE.MEAL_ACCEPTANCE]: { title: "Alimentação" },
                [SYS_PAGE.WEIGHT]: { title: "Peso" },
                [SYS_PAGE.NECESSITIES]: { title: "Necessidades" },

                [SYS_PAGE.BODY_TEMPERATURE]: { title: "Temperatura" },
                [SYS_PAGE.BLOOD_PRESSURE]: { title: "Pressão" },
                [SYS_PAGE.OXYGEN_SATURATION]: { title: "Oxigênio" },
                [SYS_PAGE.BLOOD_GLUCOSE]: { title: "Glicemia" },
                [SYS_PAGE.HEART_RATE]: { title: "Batimentos" },

                [SYS_PAGE.ALLERGIES]: { title: "Alergias" },
                [SYS_PAGE.DOCTORS]: { title: "Médicos" },
                [SYS_PAGE.CAREGIVERS]: { title: "Cuidadores" },
                [SYS_PAGE.MEDICINES]: { title: "Medicamentos" },
                [SYS_PAGE.MEDICINE_REGISTRIES]: { title: "Registros" },
                [SYS_PAGE.HEALTH_PLANS]: { title: "Planos" },
                [SYS_PAGE.EMERGENCY_CONTACTS]: { title: "Contatos" },

                [SYS_PAGE.EMERGENCY_DATA]: { title: "Emergência" },

                [SYS_PAGE.IMPORT]: { title: "Importar" },
                [SYS_PAGE.EXPORT]: { title: "Exportar" },

                [SYS_PAGE.PREFERENCES]: { title: "Preferências" }
            }
        },

        [SYS_PAGE.QUICK_ACCESS]: {
            descriptions: [
                "Aqui você pode alterar os atalhos que vão aparecer na página inicial em \"acesso rápido\"",
                "Clique em um item abaixo para removê-lo ou adicioná-lo ao atalho de acesso rápido"
            ],
            selected: {
              title: "Selecionados"
            },
            available: {
                title: "Disponíveis"
            }
        },

        [SYS_PAGE.REGISTRIES]: {
            registers: { title: "Registros" },
            patient: { title: "Paciente" },
            others: { title: "Outros" }
        },

        [SYS_PAGE.PATIENT_DATA]: {
            general: { title: "Geral" },
            manageData: { title: "Gerenciar Dados" },
            others: { title: "Outros" }
        },

        [SYS_PAGE.WEEK_SCHEDULE]: {
          subtitle: "Visualize aqui os medicamentos que o paciente deve tomar em cada dia da semana"
        },

        [SYS_PAGE.REGISTER]: {
            categories: {
                [SYS_PAGE.MEDICINES]: { title: "Medicamento" },

                [SYS_PAGE.BODY_TEMPERATURE]: { title: "Temperatura Corporal" },
                [SYS_PAGE.BLOOD_PRESSURE]: { title: "Pressão Sanguínea" },
                [SYS_PAGE.OXYGEN_SATURATION]: { title: "Saturação" },
                [SYS_PAGE.BLOOD_GLUCOSE]: { title: "Glicemia" },
                [SYS_PAGE.HEART_RATE]: { title: "Frequência Cardíaca" },

                [SYS_PAGE.MOOD]: { title: "Humor" },
                [SYS_PAGE.PAIN_LEVEL]: { title: "Nível de Dor" },
                [SYS_PAGE.SLEEP]: { title: "Qualidade de Sono" },
                [SYS_PAGE.WATER_INTAKE]: { title: "Ingestão de Água" },
                [SYS_PAGE.MEAL_ACCEPTANCE]: { title: "Aceitação de Refeições" },
                [SYS_PAGE.WEIGHT]: { title: "Peso" },
                [SYS_PAGE.NECESSITIES]: { title: "Necessidades" },

                [SYS_PAGE.ALLERGIES]: { title: "Alergia" },
                [SYS_PAGE.DOCTORS]: { title: "Médico" },
                [SYS_PAGE.CAREGIVERS]: { title: "Cuidador" },
                [SYS_PAGE.HEALTH_PLANS]: { title: "Plano de Saúde" },
                [SYS_PAGE.EMERGENCY_CONTACTS]: { title: "Contato de Emergência"}
            }
        },

        [SYS_PAGE.MONITORING]: {
            [SYS_PAGE.VITAL_SIGNS]: {
                subtitle: "Selecione uma das opções abaixo para visualizar cada tópico individualmente",

                items: {
                    [SYS_PAGE.BODY_TEMPERATURE]: { title: "Temperatura Corporal" },
                    [SYS_PAGE.BLOOD_PRESSURE]: { title: "Pressão Arterial" },
                    [SYS_PAGE.OXYGEN_SATURATION]: { title: "Saturação de Oxigênio" },
                    [SYS_PAGE.BLOOD_GLUCOSE]: { title: "Glicemia" },
                    [SYS_PAGE.HEART_RATE]: { title: "Frequência Cardíaca" }
                }
            },

            [SYS_PAGE.FOLLOW_UPS]: {
                subtitle: "Selecione uma das opções abaixo para visualizar cada tópico individualmente",

                items: {
                    [SYS_PAGE.MOOD]: { title: "Humor" },
                    [SYS_PAGE.PAIN_LEVEL]: { title: "Nível de dor" },
                    [SYS_PAGE.SLEEP]: { title: "Qualidade do Sono" },
                    [SYS_PAGE.WATER_INTAKE]: { title: "Ingestão de Água" },
                    [SYS_PAGE.MEAL_ACCEPTANCE]: { title: "Aceitação de Refeições" },
                    [SYS_PAGE.WEIGHT]: { title: "Peso" },
                    [SYS_PAGE.NECESSITIES]: { title: "Controle de Evacuação e Diurese" }
                }
            }
        },

        [SYS_PAGE.EMERGENCY_DATA]: {
            categories: {
                patient: {
                    title: "Informações do Paciente",
                    subtitle: "Clique em um das opções abaixo para editar os dados do paciente",
                    buttons: {
                        name: { title: "Nome Completo" },
                        birthDate: { title: "Data de Nascimento", },
                        bloodType: { title: "Tipo Sanguíneo", },
                        address: { title: "Endereço" }
                    }
                },

                [SYS_PAGE.EMERGENCY_CONTACTS]: { title: "Contatos de Emergência" },

                [SYS_PAGE.ALLERGIES]: { title: "Alergias Conhecidas" },

                [SYS_PAGE.HEALTH_PLANS]: { title: "Planos de Saúde" },

                others: {
                    title: "Outros",
                    buttons: {
                        [SYS_PAGE.DOCTORS]: { title: "Médicos Cadastrados" },
                        [SYS_PAGE.MEDICINES]: { title: "Medicamentos Cadastrados" },
                        [SYS_PAGE.CAREGIVERS]: { title: "Cuidadores Cadastrados" }
                    }
                }
            },

            fallback: "Nenhuma informação encontrada para categoria selecionada"
        },

        [SYS_PAGE.MEDICINES]: {
            categories: {
                registers: { title: "Medicamentos Cadastrados" }
            }
        },

        [SYS_PAGE.ALLERGIES]: {
            categories: {
                registers: { title: "Alergias Cadastradas" }
            }
        },

        [SYS_PAGE.DOCTORS]: {
            categories: {
                registers: { title: "Médicos Cadastrados" }
            }
        },

        [SYS_PAGE.CAREGIVERS]: {
            categories: {
                registers: { title: "Cuidadores Cadastrados" }
            }
        },

        [SYS_PAGE.HEALTH_PLANS]: {
            categories: {
                registers: { title: "Planos de Saúde Cadastrados" }
            }
        },

        [SYS_PAGE.EMERGENCY_CONTACTS]: {
            categories: {
                registers: { title: "Contatos de Emergência Cadastrados" }
            }
        },

        [SYS_PAGE.PREFERENCES]: {
            categories: {
                general: {
                    title: "Geral",
                    items: {
                        [SYS_PREFERENCE.THEME]: { title: "Tema do Sistema" },
                        [SYS_PREFERENCE.LANGUAGE]: { title: "Idioma do Sistema" },
                        [SYS_PREFERENCE.UNIT]: { title: "Unidade de Medida" },
                        [SYS_PREFERENCE.SCHEME]: { title: "Esquema de Cores" }
                    }
                }
            }
        },

        [SYS_PAGE.DATA_MANAGEMENT]: {
            categories: {
                [SYS_PAGE.EXPORT]: {
                    buttons: {
                      [SYS_PAGE.EXPORT_QR_CODE]: {
                          title: "Via QR Code",
                          description: "Leitura de QR Code para conexão P2P entre 2 dispositivos"
                      },
                      [SYS_PAGE.EXPORT_JSON]: {
                          title: "Gerar Arquivo de Recuperação",
                          description: "Faça o download de um arquivo no formato JSON para realizar a recuperação de forma manual posteriormente"
                      }
                    }
                },

                [SYS_PAGE.IMPORT]: {
                    buttons: {
                        [SYS_PAGE.IMPORT_QR_CODE]: {
                          title: "Leitura do Código QR",
                          description: "Leia o código QR com a câmera do seu dipositivo para obter os dados",
                        },
                        [SYS_PAGE.IMPORT_FILE]: {
                          title: "Via Arquivo de Recuperação",
                          description: "Selecione um arquivo de recuperação válido para importar os dados de um paciente"
                        }
                    }
                }
            }
        },

        [SYS_PAGE.IMPORT]: {
            subtitle: "Selecione um dos métodos abaixo para importar os dados do paciente",
            successImport: "Dados do paciente foram importados com sucesso",

            categories: {
                [SYS_PAGE.IMPORT_P2P]: {
                    title: "Conectando ao Emissor",
                    badges: {
                        finding: "Localizando dipositivo emissor",
                        receiving: "Recebendo e aplicando os dados no banco de dados local",
                        done: "Dados do paciente restaurados com sucesso"
                    },
                },

                [SYS_PAGE.IMPORT_QR_CODE]: {
                    title: "Leitura de código QR",

                    regularSubtitles: [
                        "Posicione o código QR dentro da área de leitura",
                        "O processo de transferência começará imediatamente após o reconhecimento do código"
                    ],
                    destructiveSubtitles: [
                        "Observação: É necessário conexão com a internet para processar a transferência"
                    ],

                    badges: {
                        UnavailableDeviceCamera: "Câmera indisponível",
                        InvalidQrCode: "Código QR inválido",
                        readQRCode: "Ler Código QR",
                        scanning: "Centralize o código QR na câmera"
                    }
                },

                [SYS_PAGE.IMPORT_FILE]: {
                    title: "Importar Dados via Arquivo de Recuperação",

                    regularSubtitles: [
                        "Selecione um arquivo de recuperação previamente exportado para restaurar as informações do paciente",
                    ],

                    badges: {
                        restoring: "Restaurando dados",
                        selectFile: "Selecionar Arquivo de Recuperação"
                    },
                }
            }
        },

        [SYS_PAGE.EXPORT]: {
            subtitle: "Selecione um dos métodos abaixo para exportar os dados do paciente",
            categories: {
                [SYS_PAGE.EXPORT_QR_CODE]: {
                    title: "Via QR Code",

                    regularSubtitles: [
                        "Leia o QR Code abaixo para transferir os dados do paciente do seu dispositivo para outro",
                        "Os dispositivos não precisam estar conectados na mesma internet para o processo funcionar"
                    ],
                    destructiveSubtitles: [
                        "Observação: É necessário conexão com a internet para gerar o QR Code"
                    ],

                    badges: {
                        generate: "Gerar QR Code de Transferência",
                        generating: "Craindo QR Code",
                        awaiting: "Aguardando leitura de outro dispositivo",
                        cancel: "Cancelar QR Code",
                        conectionEstablished: "Conexão Estabelecida! Enviando Dados",
                        done: "Transferência concluída com sucesso"
                    },
                },
                [SYS_PAGE.EXPORT_JSON]: {
                    title: "Via Arquivo de Recuperação",

                    regularSubtitles: [
                        "Baixe uma cópia bruta (arquivo) dos dados do paciente",
                        "Para fazer a recuperação manual, basta acessar a página 'importar' nas opções do paciente"
                    ],

                    badges: {
                        exporting: "Exportando",
                        download: "Baixar arquivo de Recuperação"
                    }
                }
            }
        },

        [SYS_PAGE.ERASE]: {
            categories: {
                erase: {
                    title: "Apagar Dados do Paciente",

                    regularSubtitles: [
                        "Ao clicar no botão abaixo TODOS os dados do paciente serão redefinidos para o padrão"
                    ],
                    destructiveSubtitles: [
                        "Tenha certeza de exportar os dados do paciente caso queira salvá-los"
                    ],

                    buttons: [
                        "Redefinir dados do Paciente"
                    ],
                    confirmDelete: "Tem certeza que deseja redefinir os dados do paciente para o padrão",
                    successDelete: "Dados do paciente redefinidos com sucesso"
                }
            }
        },

        [SYS_PAGE.USER_MANUAL]: {},

        [SYS_PAGE.TERMS]: {
            categories: {
                consciousUse: {
                    title: "Isenção de Responsabilidade e Uso Consciente",
                    contents: [
                        {
                            title: "Responsabilidade pelos Dados Cadastrados",
                            regularSubtitles: [
                                `O FacilCare atua estritamente como uma ferramenta de auxílio e organização da rotina do cuidador`,
                                `Não nos responsabilizamos por informações incorretas cadastradas sobre dosagens, horários ou nomes de medicamentos, 
                                sendo de inteira responsabilidade do usuário cadastrar e conferir os dados corretamente`
                            ]
                        },
                        {
                            title: "Aviso Médico",
                            regularSubtitles: [
                                `Este aplicativo não substitui o parecer, diagnóstico, prescrição ou acompanhamento médico profissional`,
                                `Em casos de emergência de saúde, contate imediatamente os serviços de emergência ou o médico responsável registrado
                                 na ficha do paciente`
                            ]
                        }
                    ]
                },
                dataPrivacy: {
                    title: "Privacidade de Dados",
                    contents: [
                        {
                            title: "Onde seus dados ficam salvos?",
                            regularSubtitles: [
                                `Todos os dados pessoais (nome, idade, tipo sanguíneo e contatos de emergência, por exemplo), 
                                 registros fisiológicos (sinais vitais, humor, sono e etc) e histórico de medicamentos são
                                 armazenados exclusivamente de forma local no dispositivo do usuário, utilizando o banco de dados embutido
                                 no navegador (IndexedDB)`
                            ]
                        },
                        {
                            title: "Sem Servidores na Nuvem",
                            regularSubtitles: [
                                `O FacilCare não possui banco de dados na nuvem nem servidores centrais de armazenamento. Dados pessoais do paciente nunca são enviados, 
                                coletados ou processados por desenvolvedores ou terceiros de forma deliberada`
                            ]
                        }
                    ]
                },
                telemetry: {
                    title: "Ausência de Rastreamento e Telemetria",
                    contents: [
                        {
                            title: "Sem Contas ou Login Externo",
                            regularSubtitles: [
                                `O sistema não exige a criação de cadastro com e-mail, senhas ou autenticação em servidores remotos`
                            ]
                        },
                        {
                            title: "Sem Cookies de Rastreamento ou Analytics",
                            regularSubtitles: [
                                `O sistema não utiliza cookies de rastreamento ou ferramentas externas de telemetria e análise de comportamento`
                            ]
                        }
                    ]
                },
                devicePermissions: {
                    title: "Permissões de Dispositivo",
                    subtitle: `Para oferecer uma experiência completa, nosso sistema solicita permissões específicas que operam estritamente no seu dispositivo`,
                    contents: [
                        {
                            title: "Câmera do Dispositivo",
                            regularSubtitles: [
                                "Câmera do dispositivo é utilizada apenas para realização da recuperação dos dados do paciente por meio da leitura do código QR"
                            ]
                        },
                        {
                            title: "Notificações (em desenvolvimento)",
                            regularSubtitles: [
                                `Notificações são utilizadas exclusivamente para disparar alertas visuais e sonoros no horário exato de administração de cada medicamento 
                                cadastrados, por exemplo`
                            ]
                        },
                        {
                            title: "Persistência de Armazenamento",
                            regularSubtitles: [
                                `O aplicativo solicita ao navegador a permissão para garantir que o sistema operacional não apague a base de dados 
                                durante rotinas automáticas de limpeza de memória do dispositivo`
                            ]
                        }
                    ]
                },
                dataManagement: {
                    title: "Troca de Dados, Backups e Transferências entre Dispositivos",
                    contents: [
                        {
                            title: "Backup Manual (JSON)",
                            regularSubtitles: [
                                `A responsabilidade pela prevenção contra perda física do dispositivo é do próprio usuário, que pode gerar e baixar a qualquer momento
                                um arquivo de recuperação em formato .'JSON'`
                            ]
                        },
                        {
                            title: "Transferência de Dados",
                            regularSubtitles: [
                                `Ao optar por transferir dados para outro dispositivo via QR Code, o FácilCare estabelece uma conexão direta ponto-a-ponto (Peer-to-Peer) 
                                entre os dois dispositivos`,
                                `Ressalva de Rede: Para estabelecimento inicial do pareamento P2P pelo QR Code, é necessária uma conexão temporária com a internet. 
                                Nenhum dado do paciente fica armazenado nesse servidor — a carga de dados trafega diretamente entre os dois dispositivos`
                            ]
                        }
                    ]
                },
                dataExclusion: {
                    title: "Exclusão de Dados",
                    contents: [
                        {
                            title: "Limpando Cache/Armazenamento do Navegador",
                            regularSubtitles: [
                                `Como os dados residem estritamente no seu navegador, o usuário pode apagá-los permanentemente a qualquer momento limpando o cache/armazenamento 
                                do navegador para este site ou utilizando a opção de redefinição própria do sistema`
                            ]
                        }
                    ]
                }
            }
        }
    },

    footer: {
        [SYS_PAGE.HOME]: {
            buttons: {
                primary: {
                    title: "Administrar Medicamento"
                }
            }
        },

        [SYS_PAGE.BODY_TEMPERATURE]: {
            buttons: {
                primary: {
                    title: "Registrar Temperature Corporal"
                }
            }
        },
        [SYS_PAGE.BLOOD_PRESSURE]: {
            buttons: {
                primary: {
                    title: "Registrar Pressão Arterial"
                }
            }
        },
        [SYS_PAGE.OXYGEN_SATURATION]: {
            buttons: {
                primary: {
                    title: "Registrar Saturação"
                }
            }
        },
        [SYS_PAGE.BLOOD_GLUCOSE]: {
            buttons: {
                primary: {
                    title: "Registrar Glicemia"
                }
            }
        },
        [SYS_PAGE.HEART_RATE]: {
            buttons: {
                primary: {
                    title: "Registrar Frequência Cardíaca"
                }
            }
        },

        [SYS_PAGE.MOOD]: {
            buttons: {
                primary: {
                    title: "Registar Humor"
                }
            }
        },
        [SYS_PAGE.PAIN_LEVEL]: {
            buttons: {
                primary: {
                    title: "Registrar Nível de Dor"
                }
            }
        },
        [SYS_PAGE.SLEEP]: {
            buttons: {
                primary: {
                    title: "Registrar Qualidade de Sono"
                }
            }
        },
        [SYS_PAGE.WATER_INTAKE]: {
            buttons: {
                primary: {
                    title: "Registrar Ingestão de Água"
                }
            }
        },
        [SYS_PAGE.MEAL_ACCEPTANCE]: {
            buttons: {
                primary: {
                    title: "Registrar Aceitação de Refeições"
                }
            }
        },
        [SYS_PAGE.WEIGHT]: {
            buttons: {
                primary: {
                    title: "Registrar Peso"
                }
            }
        },
        [SYS_PAGE.NECESSITIES]: {
            buttons: {
                primary: {
                    title: "Registrar Necessidades"
                }
            }
        },

        [SYS_PAGE.MEDICINES]: {
            buttons: {
                primary: {
                    title: "Registrar Novo Medicamento"
                }
            }
        },

        [SYS_PAGE.ALLERGIES]: {
            buttons: {
                primary: {
                    title: "Registrar Nova Alergia"
                }
            }
        },

        [SYS_PAGE.DOCTORS]: {
            buttons: {
                primary: {
                    title: "Registrar Novo Médico"
                }
            }
        },

        [SYS_PAGE.CAREGIVERS]: {
            buttons: {
                primary: {
                    title: "Registrar Novo Cuidador"
                }
            }
        },

        [SYS_PAGE.HEALTH_PLANS]: {
            buttons: {
                primary: {
                    title: "Registrar Novo Plano de Saúde"
                }
            }
        },

        [SYS_PAGE.EMERGENCY_CONTACTS]: {
            buttons: {
                primary: {
                    title: "Registrar Novo Contato de Emergência"
                }
            }
        }
    },

    [SYS_PAGE.NOTIFICATIONS]: {
        title: "Notificações",
        markAsRead: "Marque todas como lidas"
    },

    charts: {
        fallback: "Não há um gráfico configurado para o elemento selecionado",

        filters: {
            today: { title: "Hoje" },
            week: { title: "7 dias" },
            twoWeeks: { title: "14 dias" },
            threeWeeks: { title: "21 dias" },
            month: { title: "30 dias" },
            twoMonths: { title: "60 dias" },
            all: { title: "Todos" }
        },

        [SYS_PAGE.VITAL_SIGNS]: {
            fallback: "Não há medições válidas para exibir",

            [SYS_PAGE.BLOOD_PRESSURE]: {
                y_axis: "Pressão Arterial",
                x_axis: "Data da medição",
                values: {
                    systolic: "Sistólica",
                    diastolic: "Diastólica"
                }
            },
            [SYS_PAGE.BODY_TEMPERATURE]: {
                y_axis: "Temperatura Corporal",
                x_axis: "Data da medição",
                values: {
                    value: "Temperatura"
                }
            },
            [SYS_PAGE.OXYGEN_SATURATION]: {
                y_axis: "Saturação",
                x_axis: "Data da medição",
                values: {
                    value: "Saturação"
                }
            },

            [SYS_PAGE.BLOOD_GLUCOSE]: {
                y_axis: "Glicemia",
                x_axis: "Data da medição",
                values: {
                    value: "Glicemia"
                }
            },
            [SYS_PAGE.HEART_RATE]: {
                y_axis: "Frequência Cardíaca",
                x_axis: "Data da medição",
                values: {
                    value: "Frequência Cardíaca"
                }
            }
        },
    },

    formPopupTypes: {
        [FORM_TYPE.CREATE]: { title: "Adicionar" },
        [FORM_TYPE.EDIT]: { title: "Atualizar" }
    },

    formTemplates: {
        name: {
            header: {
                title: "Nome do Paciente"
            },

            main: {
                inputs: {
                    name: {
                        label: "Nome de Paciente",
                        placeholder: "ex: João Gomes Pereira"
                    }
                }
            }
        },
        birthDate: {
            header: {
                title: "Data de Nascimento"
            },

            main: {
                inputs: {
                    birthDate: {
                        label: "Data de Nascimento"
                    }
                }
            }
        },
        bloodType: {
            header: {
                title: "Tipo Sanguíneo"
            },

            main: {
                inputs: {
                    bloodType: {
                        label: "Tipo Sanguíneo"
                    }
                }
            }
        },
        address: {
            header: {
                title: "Endereço do Paciente"
            },

            main: {
                inputs: {
                    address: {
                        label: "Endereço",
                        placeholder: "R. Alpha, 135 - Bairro, Cidade"
                    }
                }
            }
        },

        [SYS_PAGE.BODY_TEMPERATURE]: {
            header: {
                title: "Registro de Temperatura Corporal"
            },

            main: {
                inputs: {
                    value: {
                        label: "Temperatura"
                    },
                    dateTime: {
                        label: "Data e Hora da Medição"
                    },
                    caregiverId: {
                        label: "Cuidador Responsável"
                    },
                    observations: {
                        label: "Observações",
                        placeholder: "Relate alguma particularidade..."
                    }
                }
            },
        },

        [SYS_PAGE.BLOOD_PRESSURE]: {
            header: {
                title: "Registro de Pressão Sanguínea"
            },

            main: {
                inputs: {
                    value: {
                        label: "Pressão Sanguínea"
                    },
                    dateTime: {
                        label: "Data e Hora da Medição"
                    },
                    caregiverId: {
                        label: "Cuidador Responsável"
                    },
                    observations: {
                        label: "Observações",
                        placeholder: "Relate alguma particularidade..."
                    }
                }
            }
        },

        [SYS_PAGE.OXYGEN_SATURATION]: {
            header: {
                title: "Registro de Saturação"
            },

            main: {
                inputs: {
                    value: {
                        label: "Saturação"
                    },
                    dateTime: {
                        label: "Data e Hora da Medição"
                    },
                    caregiverId: {
                        label: "Cuidador Responsável"
                    },
                    observations: {
                        label: "Observações",
                        placeholder: "Relate alguma particularidade..."
                    }
                }
            }
        },

        [SYS_PAGE.BLOOD_GLUCOSE]: {
            header: {
                title: "Registro de Glicemia"
            },

            main: {
                inputs: {
                    value: {
                        label: "Glicemia"
                    },
                    dateTime: {
                        label: "Data e Hora da Medição"
                    },
                    caregiverId: {
                        label: "Cuidador Responsável"
                    },
                    observations: {
                        label: "Observações",
                        placeholder: "Relate alguma particularidade..."
                    }
                }
            }
        },

        [SYS_PAGE.HEART_RATE]: {
            header: {
                title: "Registro de Frequência Cardíaca"
            },

            main: {
                inputs: {
                    value: {
                        label: "Frequência Cardíaca"
                    },
                    dateTime: {
                        label: "Data e Hora da Medição"
                    },
                    caregiverId: {
                        label: "Cuidador Responsável"
                    },
                    observations: {
                        label: "Observações",
                        placeholder: "Relate alguma particularidade..."
                    }
                }
            }
        },

        [SYS_PAGE.MOOD]: {
            header: {
                title: "Registro de Humor"
            },

            main: {
                inputs: {
                    value: {
                        label: "Como está se sentindo?"
                    },
                    dateTime: {
                        label: "Data e Hora da Medição"
                    },
                    caregiverId: {
                        label: "Cuidador Responsável"
                    },
                    observations: {
                        label: "Observações",
                        placeholder: "Relate alguma particularidade..."
                    }
                }
            }
        },

        [SYS_PAGE.PAIN_LEVEL]: {
            header: {
                title: "Registro de Nível de Dor"
            },

            main: {
                inputs: {
                    value: {
                        label: "Nível de Dor"
                    },
                    dateTime: {
                        label: "Data e Hora da Medição"
                    },
                    caregiverId: {
                        label: "Cuidador Responsável"
                    },
                    observations: {
                        label: "Observações",
                        placeholder: "Relate alguma particularidade..."
                    }
                }
            }
        },

        [SYS_PAGE.SLEEP]: {
            header: {
                title: "Registro de Qualidade do Sono"
            },

            main: {
                inputs: {
                    value: {
                        label: "Qualidade do Sono"
                    },
                    dateTime: {
                        label: "Data e Hora da Medição"
                    },
                    caregiverId: {
                        label: "Cuidador Responsável"
                    },
                    observations: {
                        label: "Observações",
                        placeholder: "Relate alguma particularidade..."
                    }
                }
            }
        },

        [SYS_PAGE.WATER_INTAKE]: {
            header: {
                title: "Registro de Ingestão de Água"
            },

            main: {
                inputs: {
                    value: {
                        label: "Quantidade"
                    },
                    dateTime: {
                        label: "Data e Hora da Medição"
                    },
                    caregiverId: {
                        label: "Cuidador Responsável"
                    },
                    observations: {
                        label: "Observações",
                        placeholder: "Relate alguma particularidade..."
                    }
                }
            }
        },

        [SYS_PAGE.MEAL_ACCEPTANCE]: {
            header: {
                title: "Registro de Aceitação de Refeições"
            },

            main: {
                inputs: {
                    value: {
                        label: "Descrição da Aceitação",
                        placeholder: "ex: Paciente comeu sem problemas para mastigar..."
                    },
                    dateTime: {
                        label: "Data e Hora da Medição"
                    },
                    caregiverId: {
                        label: "Cuidador Responsável"
                    },
                    observations: {
                        label: "Observações",
                        placeholder: "Relate alguma particularidade..."
                    }
                }
            }
        },

        [SYS_PAGE.WEIGHT]: {
            header: {
                title: "Registro de Peso"
            },

            main: {
                inputs: {
                    value: {
                        label: "Peso"
                    },
                    dateTime: {
                        label: "Data e Hora da Medição"
                    },
                    caregiverId: {
                        label: "Cuidador Responsável"
                    },
                    observations: {
                        label: "Observações",
                        placeholder: "Relate alguma particularidade..."
                    }
                }
            }
        },

        [SYS_PAGE.NECESSITIES]: {
            header: {
                title: "Registro de Controle de Evacuação e Diurese"
            },

            main: {
                inputs: {
                    value: {
                        label: "Descrição do Controle",
                        placeholder: "ex: Paciente evacuando normalmente..."
                    },
                    dateTime: {
                        label: "Data e Hora da Medição"
                    },
                    caregiverId: {
                        label: "Cuidador Responsável"
                    },
                    observations: {
                        label: "Observações",
                        placeholder: "Relate alguma particularidade..."
                    }
                }
            }
        },

        [SYS_PAGE.MEDICINES]: {
            header: {
                title: "Dados de Medicamento"
            },

            main: {
                inputs: {
                    administrationWeekDays: {
                        label: "Dias de Administração"
                    },
                    name: {
                        label: "Nome do Medicamento",
                        placeholder: "Tylenol - 500mg"
                    },
                    routeAdmin: {
                        label: "Rota de Administração"
                    },
                    administrationTimes: {
                        label: "Horários de Administração"
                    },
                    observations: {
                        label: "Observações",
                        placeholder: "Observações aqui"
                    }
                }
            }
        },
        [SYS_PAGE.CAREGIVERS]: {
            header: {
                title: "Dados de Cuidador"
            },

            main: {
                inputs: {
                    name: {
                        label: "Nome do Cuidador",
                        placeholder: "ex: Marcio Cunha Pereira"
                    },
                    startDate: {
                        label: "Data de Início dos Cuidados"
                    },
                    phone: {
                        label: "Telefone de Contato",
                        placeholder: "(XX) X XXXX-XXXX"
                    }
                }
            }
        },
        [SYS_PAGE.DOCTORS]: {
            header: {
                title: "Dados de Médico"
            },

            main: {
                inputs: {
                    name: {
                        label: "Nome do Médico",
                        placeholder: "ex: Pedro Silva Gomes"
                    },
                    speciality: {
                        label: "Especialidade"
                    },
                    phone: {
                        label: "Telefone de Contato",
                        placeholder: "(XX) X XXXX-XXXX"
                    }
                }
            }
        },
        [SYS_PAGE.ALLERGIES]: {
            header: {
                title: "Alergia"
            },
            main: {
                inputs: {
                    name: {
                        label: "Nome da Alergia",
                        placeholder: "Alergia a Penicilina"
                    }
                }
            }
        },
        [SYS_PAGE.HEALTH_PLANS]: {
            header: {
                title: "Plano de Saúde"
            },
            main: {
                inputs: {
                    name: {
                        label: "Nome do Plano",
                        placeholder: "Plano SUS"
                    }
                }
            }
        },
        [SYS_PAGE.EMERGENCY_CONTACTS]: {
            header: {
                title: "Contato de Emergência"
            },

            main: {
                inputs: {
                    name: {
                        label: "Nome da Pessoa",
                        placeholder: "Augusto Morais Lemos"
                    },
                    kinship: {
                        label: "Parentesco"
                    },
                    phone: {
                        label: "Telefone de Contato",
                        placeholder: "(XX) X XXXX-XXXX"
                    }
                }
            }
        }
    },

    confirmPopupTemplates: {
        deleteConfirm: {
            title: "Tem certeza que deseja remover o {item} selecionado"
        },
        resetData: {
            title: "Tem certeza que deseja redefinir os dados do paciente"
        }
    },

    infoCardMessages: {
        successDelete: {
            title: "Dados do paciente redefinidos com sucesso"
        },
        p2pDone: {
            title: "Dados do paciente restaurados com sucesso"
        },
        qrCodeDone: {
            title: "Transferência concluída com sucesso"
        },
        successImport: {
            title: "Dados do paciente foram importados com sucesso"
        }
    },

    warningMessages: {
        PatientNotFound: {
            title: "O paciente selecionado não foi encontrado"
        },
        PatientUpdated: {
            title: "Os dados do paciente foram atualizados com sucesso"
        },
        ItemNotFound: {
            title: "Item não encotrado"
        },

        SystemDataReset: {
            title: "Os dados do paciente foram redefinidos com sucesso"
        },
        NotificationNotFound: {
            title: "A Notificação selecionada não foi encontrada"
        },

        NoVitalSignFound: {
            title: "Nenhum sinal vital foi encontrado"
        },
        NoVitalSignByField: {
            title: "Nenhum sinal vital foi encontrado com base no campo selecionado"
        },
        NoVitalSignByDate: {
            title: "Nenhum sinal vital foi encontrado com base no intervalo de datas selecionado"
        },
        NoVitalSignByFieldAndDate: {
            title: "Nenhum sinal vital foi encontrado com base no intervalo de datas e no campo selecionado"
        },
        VitalSignNotFound: {
            title: "Sinal vital selecionado não encontrado"
        },
        VitalSignCreated: {
            title: "O sinal vital foi criado com sucesso"
        },
        VitalSignUpdated: {
            title: "Os dados do sinal vital selecionado foram atualizados com sucesso"
        },
        VitalSignDeleted: {
            title: "Sinal vital selecionado foi excluído com sucesso"
        },

        NoFollowUpFound: {
            title: "Nenhum acompanhamento foi encontrado"
        },
        NoFollowUpByField: {
            title: "Nenhum acompanhamento foi encontrado com base no campo selecionado"
        },
        NoFollowUpByDate: {
            title: "Nenhum acompanhamento foi encontrado com base no intervalo de datas selecionado"
        },
        NoFollowUpByFieldAndDate: {
            title: "Nenhum acompanhamento foi encontrado com base no intervalo de datas e no campo selecionado"
        },
        FollowUpNotFound: {
            title: "O acompanhamento selecionado não foi encontrado"
        },
        FollowUpUpdated: {
            title: "Os Dados do acompanhamento selecionado foram atualizados com sucesso"
        },
        FollowUpDeleted: {
            title: "O acompanhamento selecionado foi excluído com sucesso"
        },
        FollowUpCreated: {
            title: "O acompanhamento foi criado com sucesso"
        },

        NoAllergyFound: {
            title: "Nenhuma alergia foi encontrado"
        },
        AllergyNotFound: {
            title: "A alergia selecionada não foi encontrada"
        },
        AllergyUpdated: {
            title: "Os dados da alergia selecionada foram atualizados com sucesso"
        },
        AllergyDeleted: {
            title: "A alergia selecionada foi excluído com sucesso"
        },
        AllergyCreated: {
            title: "Nova alergia adicionada com sucesso"
        },
        AllergyCreationFailed: {
            title: "Erro ao tentar adicionar uma alergia, tente novamente mais tarde"
        },
        AllergyUpdateFailed: {
            title: "Erro ao tentar atualizar dados de uma alergia, tente novamente mais tarde"
        },
        AllergyDeleteFailed: {
            title: "Erro ao tentar remover uma alergia, tente novamente mais tarde"
        },

        NoCaregiverFound: {
            title: "Nenhum cuidador foi encontrado"
        },
        CaregiverNotFound: {
            title: "O cuidador selecionado não foi encontrado"
        },
        CaregiverUpdated: {
            title: "Os dados do cuidador selecionado foram atualizados com sucesso"
        },
        CaregiverDeleted: {
            title: "O cuidador selecionado foi excluído com sucesso"
        },
        CaregiverCreated: {
            title: "Novo cuidador adicionado com sucesso"
        },
        CaregiverCreationFailed: {
            title: "Erro ao tentar adicionar um cuidador, tente novamente mais tarde"
        },
        CaregiverUpdateFailed: {
            title: "Erro ao tentar atualizar dados de uma cuidador, tente novamente mais tarde"
        },
        CaregiverDeleteFailed: {
            title: "Erro ao tentar remover um cuidador, tente novamente mais tarde"
        },

        NoDoctorFound: {
            title: "Nenhum médico foi encontrado"
        },
        DoctorNotFound: {
            title: "O médico selecionado não foi encontrado"
        },
        DoctorUpdated: {
            title: "Os dados do médico selecionado foram atualizados com sucesso"
        },
        DoctorDeleted: {
            title: "O médico selecionado foi excluído com sucesso"
        },
        DoctorCreated: {
            title: "Novo médico adicionado com sucesso"
        },
        DoctorCreationFailed: {
            title: "Erro ao tentar adicionar um médico, tente novamente mais tarde"
        },
        DoctorUpdateFailed: {
            title: "Erro ao tentar atualizar dados de uma médico, tente novamente mais tarde"
        },
        DoctorDeleteFailed: {
            title: "Erro ao tentar remover um médico, tente novamente mais tarde"
        },

        NoEmergencyContactFound: {
            title: "Nenhum contato de emergência foi encontrado"
        },
        EmergencyContactNotFound: {
            title: "O contato de emergência selecionado não foi encontrado"
        },
        EmergencyContactUpdated: {
            title: "Os dados do contato de emergência selecionado foram atualizados com sucesso"
        },
        EmergencyContactDeleted: {
            title: "O contato de emergência selecionado foi excluído com sucesso"
        },
        EmergencyContactCreated: {
            title: "Novo contato de emergência adicionado com sucesso"
        },
        EmergencyContactCreationFailed: {
            title: "Erro ao tentar adicionar um contato de emergência, tente novamente mais tarde"
        },
        EmergencyContactUpdateFailed: {
            title: "Erro ao tentar atualizar dados de uma contato de emergência, tente novamente mais tarde"
        },
        EmergencyContactDeleteFailed: {
            title: "Erro ao tentar remover um contato de emergência, tente novamente mais tarde"
        },

        NoHealthPlanFound: {
            title: "Nenhum plano de saúde foi encontrado"
        },
        HealthPlanNotFound: {
            title: "O plano de saúde selecionado não foi encontrado"
        },
        HealthPlanUpdated: {
            title: "Os dados do plano de saúde selecionado foram atualizados com sucesso"
        },
        HealthPlanDeleted: {
            title: "O plano de saúde selecionado foi excluído com sucesso"
        },
        HealthPlanCreated: {
            title: "Novo plano de saúde adicionado com sucesso"
        },
        HealthPlanCreationFailed: {
            title: "Erro ao tentar adicionar um plano de saúde, tente novamente mais tarde"
        },
        HealthPlanUpdateFailed: {
            title: "Erro ao tentar atualizar dados de um plano de saúde, tente novamente mais tarde"
        },
        HealthPlanDeleteFailed: {
            title: "Erro ao tentar remover um plano de saúde, tente novamente mais tarde"
        },

        NoMedicineFound: {
            title: "Nenhum medicamento foi encontrado"
        },
        MedicineNotFound: {
            title: "O medicamento selecionado não foi encontrado"
        },
        MedicineUpdated: {
            title: "Os dados do medicamento selecionado foram atualizados com sucesso"
        },
        MedicineDeleted: {
            title: "O medicamento selecionado foi excluído com sucesso"
        },
        MedicineCreated: {
            title: "Novo medicamento adicionado com sucesso"
        },
        MedicineCreationFailed: {
            title: "Erro ao tentar adicionar um medicamento, tente novamente mais tarde"
        },
        MedicineUpdateFailed: {
            title: "Erro ao tentar atualizar dados de um medicamento, tente novamente mais tarde"
        },
        MedicineDeleteFailed: {
            title: "Erro ao tentar remover um medicamento, tente novamente mais tarde"
        },

        MedicineScheduleEmpty: {
            title: "Nenhuma administração encontrada"
        },
        NoMedicineScheduleBySelectedDay: {
            title: "Nenhuma administração encontrada com base no dia da semana selecionado"
        },
        MedicineScheduleFound: {
            title: "Administração encontrada"
        },
        MedicineScheduleNotFound: {
            title: "Administração específica não foi encontrada"
        },
        MedicineScheduleDeleted: {
            title: "Adminitração removida com sucesso"
        },
        MedicineScheduleCreated: {
            title: "Administração adicionada com sucesso"
        },

        QuickAccessListEmpty: {
            title: "Nenhum item foi selecionado para o acesso rápido ainda"
        },
        QuickAccessItemNotFound: {
            title: "Atalho inserido no acesso rápido não foi encontrado"
        },
        QuickAccessItemFound: {
            title: "Atalho inserido no acesso rápido encontrado"
        },
        QuickAccessItemRemoved: {
            title: "Atalho selecionado removido do acesso rápido"
        },

        NoMedicineForToday: {
            title: "Nenhum medicamento a ser administrado hoje!"
        },

        InvalidDateInterval: {
            title: "Intervalo de data inválido. Data mínima deve ser menor que a data máxima"
        },

        ExportFailed: {
            title: "Erro ao tentar exportar dados do paciente"
        },
        ImportFailed: {
            title: "Erro ao tentar importar dados do paciente"
        },
        P2PExportFailed: {
            title: "Erro ao exportar dados do paciente via QR Code"
        },
        P2PConnectionInterrupted: {
            title: "A conexão foi interrompida antes da conclusão"
        },
        P2PImportFailed: {
            title: "Erro ao importar dados do paciente via QR Code"
        },
        P2PReceiveFailed: {
            title: "Erro ao receber dados do paciente via QR Code"
        },
        HostConnectionFailed: {
            title: "Erro ao tentar se conectar ao outro dispositivo"
        },
        HostNotFound: {
            title: "O emissor de dados não foi encontrado. Tente novamente mais tarde"
        },
        OfflineDevice: {
            title: "O seu dispositivo está não está conectado à uma rede. Tente novamente quando estiver online"
        },
        QRCodeGenFailed: {
            title: "Erro ao gerar o QR Code"
        },
        JSONImportSuccess: {
            title: "Os dados importados com sucesso"
        },
        exportJSONSuccess: {
            title: "Os dados exportados com sucesso"
        },
        InvalidBackupFile: {
            title: "Arquivo de recuperação inválido. Tente novamente com outro arquivo"
        },
        linkCopied: {
            title: "Link copia para a área de transferência!"
        },

        generic: {
            title: "Um erro inesperado aconteceu. Tente novamente mais tarde"
        }
    },

    mainNavigationBar: {
        [SYS_PAGE.HOME]: { title: "Início" },
        [SYS_PAGE.REGISTRIES]: { title: "Registros" },
        [SYS_PAGE.WEEK_SCHEDULE]: { title: "Calendário" },
        [SYS_PAGE.PATIENT_DATA]: { title: "Outros" }
    },

    pwaUpdate: {
        newVersion: {
            title: "Nova versão disponível",
            description: "Uma nova versão do FacilCare está disponível. Atualize para aproveitar as melhorias"
        },
        upToDate: {
            title: "FacilCare pronto para uso offline",
            description: "Sistema atualizado com sucesso"
        }
    },

    userMoods: {
        [USER_MOOD.AWESOME]: {
            label: "Muito Feliz"
        },
        [USER_MOOD.ANGRY]: {
            label: "Irritado"
        },
        [USER_MOOD.FRUSTRATED]: {
            label: "Frustrado"
        },
        [USER_MOOD.HAPPY]: {
            label: "Feliz"
        },
        [USER_MOOD.SAD]: {
            label: "Triste"
        },
        [USER_MOOD.SCARED]: {
            label: "Medo"
        },
        [USER_MOOD.STRESSED]: {
            label: "Estressado"
        }
    }
}