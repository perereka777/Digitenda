import { InstitutionalPage } from "../../components/ui/InstitutionalPage";
import { usePageMeta } from "../../hooks/usePageMeta";
import { siteConfig } from "../../config/site";

export function PrivacyPage() {
  usePageMeta("Política de Privacidade");

  return (
    <InstitutionalPage
      eyebrow="Legal"
      title="Política de Privacidade e Proteção de Dados"
      subtitle="Como a Digitenda trata dados pessoais em conformidade com a Lei Geral de Proteção de Dados Pessoais — LGPD (Lei nº 13.709/2018)."
    >
      <section>
        <h2 className="text-lg font-bold text-ink">1. Controlador e encarregado</h2>
        <p className="mt-2 text-muted">
          O controlador dos dados pessoais tratados na navegação pelo domínio {siteConfig.domain} é a
          entidade operadora da marca DIGITENDA ({siteConfig.contact.legalNamePlaceholder}), que deverá
          indicar formalmente seu Encarregado de Dados (DPO) e canal de atendimento nos campos
          corporativos antes do lançamento público.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-ink">2. Dados que coletamos e finalidades</h2>
        <ul className="mt-2 list-disc space-y-2.5 pl-5 text-muted">
          <li>
            <strong className="text-ink">Dados de navegação e dispositivo:</strong> endereço IP,
            tipo de navegador, páginas visitadas e origem de campanha (parâmetros UTM) podem ser
            registrados em logs técnicos e ferramentas de métricas para segurança, prevenção a fraudes
            e melhoria da experiência.
          </li>
          <li>
            <strong className="text-ink">Dados informados por você:</strong> quando você se inscreve na
            Lista VIP (newsletter), coletamos seu endereço de e-mail com base no seu consentimento, para
            envio de curadorias, ofertas e novidades. Você pode cancelar a qualquer momento.
          </li>
          <li>
            <strong className="text-ink">Dados de compra e pagamento:</strong> informações cadastrais de
            entrega, CPF e dados de pagamento são inseridos diretamente nos ambientes da Cartpanda ou do
            marketplace parceiro, que possuem suas próprias políticas de privacidade como operadores/controladores da transação. Não armazenamos número completo de cartão ou CVV em nossos servidores.
          </li>
          <li>
            <strong className="text-ink">Atendimento ao cliente:</strong> nome, e-mail, contato e
            histórico de mensagens quando você aciona nosso suporte, para resolução do chamado e
            cumprimento de obrigações legais (base legal: execução de contrato, cumprimento de obrigação
            legal/regulatória e legítimo interesse na prevenção a fraudes).
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-bold text-ink">3. Cookies e armazenamento local do navegador</h2>
        <p className="mt-2 text-muted">
          Utilizamos recursos de armazenamento local (<code>localStorage</code> e{" "}
          <code>sessionStorage</code>) para manter funcionalidades essenciais da vitrine funcionando
          entre páginas:
        </p>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-muted">
          <li>Carrinho de compras e cupom selecionado (para você não perder a seleção ao navegar);</li>
          <li>Lista de produtos favoritos;</li>
          <li>Preferência de fechamento da barra de avisos superior e inscrição local da newsletter quando o serviço externo ainda não está ativo.</li>
        </ul>
        <p className="mt-2 text-muted">
          Você pode apagar esses dados a qualquer momento nas configurações de privacidade do seu
          navegador. Caso ferramentas de analytics, pixel de publicidade ou chat externo sejam ativados
          no lançamento, este documento e o banner de consentimento deverão ser atualizados previamente.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-ink">4. Compartilhamento de dados</h2>
        <p className="mt-2 text-muted">
          Compartilhamos dados pessoais somente na medida necessária para operar a loja: com a{" "}
          <strong className="text-ink">Cartpanda</strong> (processamento de checkout e pedidos), com
          transportadoras e operadores logísticos (para entrega e rastreamento), com prestadores de
          atendimento, antifraude e infraestrutura, e quando exigido por lei ou ordem judicial. Para
          itens redirecionados a marketplaces parceiros, os dados que você fornecer na plataforma deles
          são regidos pela política daquele parceiro.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-ink">5. Seus direitos como titular (art. 18 da LGPD)</h2>
        <p className="mt-2 text-muted">
          Você pode solicitar a qualquer momento: confirmação da existência de tratamento, acesso aos
          dados, correção de dados incompletos ou inexatos, anonimização ou eliminação de dados
          desnecessários, portabilidade, informação sobre compartilhamentos, revogação do consentimento
          e eliminação de dados tratados com base nele (ressalvadas hipóteses legais de guarda obrigatória,
          como documentos fiscais). Pedidos podem ser enviados para{" "}
          <a href={`mailto:${siteConfig.contact.email}`} className="font-semibold text-brand underline">
            {siteConfig.contact.email}
          </a>{" "}
          (placeholder).
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-ink">6. Retenção e segurança</h2>
        <p className="mt-2 text-muted">
          Mantemos dados pessoais apenas pelo período necessário para as finalidades informadas e para
          cumprimento de obrigações fiscais, contábeis e de defesa em processos, adotando medidas
          técnicas razoáveis de segurança (criptografia em trânsito HTTPS, controle de acesso e
          atualização de dependências) contra acessos não autorizados ou perda acidental.
        </p>
      </section>
    </InstitutionalPage>
  );
}
